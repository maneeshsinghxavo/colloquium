import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_OPENROUTER_MODEL = 'openrouter/free';
const MAX_HISTORY_MESSAGES = 40;
const MAX_SESSIONS = 200;

const SYSTEM_MESSAGE =
  "You're a helpful AI assistant in Colloquium, an editorial research archive and inquiry commons. Answer questions clearly, thoughtfully, and accurately. When the user references a specific paper or asks about research, ground your response in empirical reasoning and suggest related avenues of inquiry.";

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// In-memory session history store (equivalent to LangChain's store[session_id] = InMemoryChatMessageHistory())
const store = new Map<string, ChatMessage[]>();

function getOrCreateHistory(sessionId: string): ChatMessage[] {
  if (!store.has(sessionId)) {
    if (store.size >= MAX_SESSIONS) {
      const oldestKey = store.keys().next().value;
      if (oldestKey) store.delete(oldestKey);
    }
    store.set(sessionId, []);
  }
  return store.get(sessionId)!;
}

function sanitizeSessionId(raw: unknown): string {
  if (typeof raw !== 'string') return 'default';
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned.slice(0, 64) || 'default';
}

interface ArticleContextInput {
  title?: string;
  authors?: string[];
  doi?: string;
  abstract?: string;
}

interface OpenRouterResponse {
  model?: string;
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
    code?: number | string;
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', provider: 'openrouter' });
  });

  // Main query endpoint mirroring the session-history prompt chain using OpenRouter free LLM
  const handleQuery = async (req: Request, res: Response) => {
    try {
      const body = req.body ?? {};
      const sessionId = sanitizeSessionId(body.session_id);
      const rawMessage = body.user_message ?? body.query;

      if (typeof rawMessage !== 'string' || !rawMessage.trim()) {
        res.status(400).json({ error: 'user_message must be a non-empty string.' });
        return;
      }

      const userMessage = rawMessage.trim();
      if (userMessage.length > 4000) {
        res.status(400).json({ error: 'user_message exceeds maximum length of 4000 characters.' });
        return;
      }

      // Mirror STOP / EXIT / END termination command from the Python loop
      if (['STOP', 'EXIT', 'END'].includes(userMessage.toUpperCase())) {
        const history = getOrCreateHistory(sessionId);
        res.json({
          session_id: sessionId,
          query: userMessage,
          response: 'Session ended. Start a new query or switch sessions anytime.',
          ended: true,
          history_length: history.length,
        });
        return;
      }

      const apiKey = process.env.OPENROUTER_API_KEY?.trim();
      if (!apiKey || apiKey === 'MY_OPENROUTER_API_KEY') {
        res.status(503).json({
          error:
            'OPENROUTER_API_KEY is not configured. Please add OPENROUTER_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const chatHistory = getOrCreateHistory(sessionId);

      // Build optional paper context if the user clicked "Ask in Chat" on a research paper
      let promptText = userMessage;
      const ctx = body.article_context as ArticleContextInput | undefined;
      if (ctx && typeof ctx === 'object' && typeof ctx.title === 'string') {
        const safeTitle = ctx.title.slice(0, 240);
        const safeDoi = typeof ctx.doi === 'string' ? ctx.doi.slice(0, 80) : '';
        const safeAbstract = typeof ctx.abstract === 'string' ? ctx.abstract.slice(0, 1200) : '';
        promptText = `[Referenced Paper: "${safeTitle}"${safeDoi ? ` (doi:${safeDoi})` : ''}]\nAbstract: ${safeAbstract}\n\nUser Question: ${userMessage}`;
      }

      const messages: ChatMessage[] = [
        { role: 'system', content: SYSTEM_MESSAGE },
        ...chatHistory,
        { role: 'user', content: promptText },
      ];

      const model = process.env.OPENROUTER_MODEL?.trim() || DEFAULT_OPENROUTER_MODEL;
      const referer = process.env.APP_URL?.trim() || `http://localhost:${PORT}`;

      const upstream = await fetch(OPENROUTER_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': referer,
          'X-Title': 'Colloquium',
        },
        body: JSON.stringify({
          model,
          messages,
        }),
      });

      const rawText = await upstream.text();
      let data: OpenRouterResponse;
      try {
        data = JSON.parse(rawText) as OpenRouterResponse;
      } catch {
        res.status(502).json({
          error: `OpenRouter returned a non-JSON response (status ${upstream.status}).`,
        });
        return;
      }

      if (!upstream.ok) {
        const errMessage =
          data.error?.message || `OpenRouter API error (status ${upstream.status}).`;
        res.status(upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502).json({
          error: errMessage,
        });
        return;
      }

      const output = (data.choices?.[0]?.message?.content ?? '').trim();
      if (!output) {
        res.status(502).json({ error: 'OpenRouter returned an empty response.' });
        return;
      }

      // Save user message and AI output to this session's in-memory history
      chatHistory.push(
        { role: 'user', content: promptText },
        { role: 'assistant', content: output }
      );

      if (chatHistory.length > MAX_HISTORY_MESSAGES) {
        chatHistory.splice(0, chatHistory.length - MAX_HISTORY_MESSAGES);
      }

      res.json({
        session_id: sessionId,
        query: userMessage,
        response: output,
        model: data.model || model,
        ended: false,
        history_length: chatHistory.length,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unexpected server error while querying OpenRouter.';
      res.status(500).json({ error: message });
    }
  };

  app.post('/api/query', handleQuery);
  app.post('/api/chat', handleQuery);

  // Retrieve a session's stored chat history
  app.get('/api/sessions/:sessionId/history', (req: Request, res: Response) => {
    const sessionId = sanitizeSessionId(req.params.sessionId);
    const history = store.get(sessionId) ?? [];
    res.json({
      session_id: sessionId,
      history_length: history.length,
      messages: history,
    });
  });

  // Clear a session's in-memory history
  app.delete('/api/sessions/:sessionId', (req: Request, res: Response) => {
    const sessionId = sanitizeSessionId(req.params.sessionId);
    store.delete(sessionId);
    res.json({ ok: true, session_id: sessionId });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Colloquium server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
