/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import {
  DISCIPLINES,
  INITIAL_CHAT_THREADS,
  RESEARCH_ARTICLES,
  RESEARCH_COLLECTIONS,
} from './data/researchData';
import { ChatRoom, ChatThread, Discipline, ResearchArticle } from './types/research';
import { Header } from './components/Header';
import { ResearchList } from './components/ResearchList';
import { ChatSidebar } from './components/ChatSidebar';
import { ArticleModal } from './components/ArticleModal';

const STORAGE_SAVED_KEY = 'colloquium_saved_ids_v1';
const STORAGE_THREADS_KEY = 'colloquium_chat_threads_v2';
const STORAGE_UPVOTES_KEY = 'colloquium_upvotes_v1';
const STORAGE_SESSION_KEY = 'colloquium_session_id_v1';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

interface QueryApiResponse {
  session_id: string;
  query: string;
  response: string;
  model?: string;
  ended?: boolean;
  history_length?: number;
  error?: string;
  detail?: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<'papers' | 'collections' | 'saved'>('papers');
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'citations'>('latest');

  const [activeArticle, setActiveArticle] = useState<ResearchArticle | null>(null);
  const [linkedChatArticle, setLinkedChatArticle] = useState<ResearchArticle | null>(null);
  const [activeRoom, setActiveRoom] = useState<ChatRoom>('all');
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [sessionId, setSessionId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_SESSION_KEY) || 'commons-1';
    } catch {
      return 'commons-1';
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY);
      return raw ? JSON.parse(raw) : ['art-amphitheater-acoustics'];
    } catch {
      return ['art-amphitheater-acoustics'];
    }
  });

  const [upvotedIds, setUpvotedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_UPVOTES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [threads, setThreads] = useState<ChatThread[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_THREADS_KEY);
      return raw ? JSON.parse(raw) : INITIAL_CHAT_THREADS;
    } catch {
      return INITIAL_CHAT_THREADS;
    }
  });

  const composerInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      // Strip transient pending flags before persisting
      const persistable = threads.map(({ pending: _p, ...rest }) => rest);
      localStorage.setItem(STORAGE_THREADS_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage quota errors
    }
  }, [threads]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UPVOTES_KEY, JSON.stringify(upvotedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [upvotedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SESSION_KEY, sessionId);
    } catch {
      // Ignore storage quota errors
    }
  }, [sessionId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeArticle) {
          setActiveArticle(null);
        } else if (isMobileChatOpen) {
          setIsMobileChatOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeArticle, isMobileChatOpen]);

  const filteredArticles = useMemo(() => {
    let list = [...RESEARCH_ARTICLES];

    if (activeSection === 'saved') {
      list = list.filter((a) => savedIds.includes(a.id));
    }

    if (selectedDiscipline !== 'All') {
      list = list.filter((a) => a.discipline === selectedDiscipline);
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.subtitle.toLowerCase().includes(q) ||
          a.abstract.toLowerCase().includes(q) ||
          a.discipline.toLowerCase().includes(q) ||
          a.doi.toLowerCase().includes(q) ||
          a.authors.some((author) => author.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'citations') {
      list.sort((a, b) => b.citationsCount - a.citationsCount);
    }

    return list;
  }, [activeSection, savedIds, selectedDiscipline, searchQuery, sortBy]);

  const handleToggleSave = (articleId: string) => {
    setSavedIds((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  };

  const handleFocusChat = () => {
    setTimeout(() => {
      composerInputRef.current?.focus();
    }, 50);
  };

  const handleDiscussInChat = (article: ResearchArticle) => {
    setLinkedChatArticle(article);
    setIsMobileChatOpen(true);
    handleFocusChat();
  };

  async function callQueryApi(
    userMessage: string,
    targetSessionId: string,
    articleId?: string
  ): Promise<QueryApiResponse> {
    const article = articleId ? RESEARCH_ARTICLES.find((a) => a.id === articleId) : undefined;
    const res = await fetch(`${API_BASE}/api/query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        session_id: targetSessionId,
        user_message: userMessage,
        article_context: article
          ? {
              title: article.title,
              authors: article.authors,
              doi: article.doi,
              abstract: article.abstract,
            }
          : undefined,
      }),
    });

    const rawText = await res.text();
    let data: QueryApiResponse;
    try {
      data = JSON.parse(rawText) as QueryApiResponse;
    } catch {
      throw new Error(
        `API returned HTML instead of JSON (status ${res.status}). Make sure the backend server is running.`
      );
    }
    if (!res.ok) {
      throw new Error(data.error || data.detail || `Request failed with status ${res.status}`);
    }
    return data;
  }

  const handleSubmitThread = async (
    content: string,
    room: Exclude<ChatRoom, 'all'>,
    articleId?: string
  ) => {
    const threadId = `thr-${Date.now()}`;
    const activeSession = sessionId;

    const newThread: ChatThread = {
      id: threadId,
      room,
      sessionId: activeSession,
      authorName: 'You',
      authorRole: `Session ${activeSession}`,
      initials: 'YO',
      timestamp: 'Just now',
      content,
      referencedArticleId: articleId,
      helpfulCount: 1,
      pending: true,
      replies: [],
    };

    setThreads((prev) => [...prev, newThread]);
    setLinkedChatArticle(null);
    setIsSubmitting(true);

    try {
      const result = await callQueryApi(content, activeSession, articleId);
      setThreads((prev) =>
        prev.map((thr) =>
          thr.id === threadId
            ? {
                ...thr,
                pending: false,
                error: undefined,
                replies: [
                  ...thr.replies,
                  {
                    id: `rep-${Date.now()}`,
                    authorName: 'Research Assistant',
                    authorRole: `Session ${result.session_id}`,
                    initials: 'RA',
                    timestamp: 'Just now',
                    isCuratorNote: true,
                    citedArticleId: articleId,
                    content: result.response,
                  },
                ],
              }
            : thr
        )
      );
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unable to reach query API.';
      setThreads((prev) =>
        prev.map((thr) =>
          thr.id === threadId
            ? {
                ...thr,
                pending: false,
                error: errMsg,
              }
            : thr
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetryThread = async (threadId: string) => {
    const target = threads.find((t) => t.id === threadId);
    if (!target || isSubmitting) return;

    const targetSession = target.sessionId || sessionId;
    setThreads((prev) =>
      prev.map((thr) =>
        thr.id === threadId ? { ...thr, pending: true, error: undefined } : thr
      )
    );
    setIsSubmitting(true);

    try {
      const result = await callQueryApi(target.content, targetSession, target.referencedArticleId);
      setThreads((prev) =>
        prev.map((thr) =>
          thr.id === threadId
            ? {
                ...thr,
                pending: false,
                error: undefined,
                replies: [
                  ...thr.replies,
                  {
                    id: `rep-${Date.now()}`,
                    authorName: 'Research Assistant',
                    authorRole: `Session ${result.session_id}`,
                    initials: 'RA',
                    timestamp: 'Just now',
                    isCuratorNote: true,
                    citedArticleId: target.referencedArticleId,
                    content: result.response,
                  },
                ],
              }
            : thr
        )
      );
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unable to reach query API.';
      setThreads((prev) =>
        prev.map((thr) =>
          thr.id === threadId ? { ...thr, pending: false, error: errMsg } : thr
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitReply = async (threadId: string, content: string) => {
    const target = threads.find((t) => t.id === threadId);
    const activeSession = target?.sessionId || sessionId;
    const replyId = `rep-user-${Date.now()}`;

    setThreads((prev) =>
      prev.map((thr) => {
        if (thr.id !== threadId) return thr;
        return {
          ...thr,
          pending: true,
          error: undefined,
          replies: [
            ...thr.replies,
            {
              id: replyId,
              authorName: 'You',
              authorRole: `Session ${activeSession}`,
              initials: 'YO',
              timestamp: 'Just now',
              content,
            },
          ],
        };
      })
    );
    setIsSubmitting(true);

    try {
      const result = await callQueryApi(content, activeSession, target?.referencedArticleId);
      setThreads((prev) =>
        prev.map((thr) =>
          thr.id === threadId
            ? {
                ...thr,
                pending: false,
                replies: [
                  ...thr.replies,
                  {
                    id: `rep-ai-${Date.now()}`,
                    authorName: 'Research Assistant',
                    authorRole: `Session ${result.session_id}`,
                    initials: 'RA',
                    timestamp: 'Just now',
                    isCuratorNote: true,
                    content: result.response,
                  },
                ],
              }
            : thr
        )
      );
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : 'Unable to reach query API.';
      setThreads((prev) =>
        prev.map((thr) =>
          thr.id === threadId ? { ...thr, pending: false, error: errMsg } : thr
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChangeSessionId = async (nextSessionId: string) => {
    setSessionId(nextSessionId);
    try {
      const res = await fetch(`${API_BASE}/api/sessions/${encodeURIComponent(nextSessionId)}/history`);
      if (!res.ok) return;
      const data = (await res.json()) as {
        session_id: string;
        messages?: Array<{ role: 'user' | 'assistant'; content: string }>;
      };
      const msgs = data.messages ?? [];
      if (msgs.length === 0) return;

      const hasLocalSessionThreads = threads.some((t) => t.sessionId === nextSessionId);
      if (hasLocalSessionThreads) return;

      const importedThreads: ChatThread[] = [];
      for (let i = 0; i < msgs.length; i += 2) {
        const userMsg = msgs[i];
        const aiMsg = msgs[i + 1];
        if (!userMsg) continue;
        importedThreads.push({
          id: `thr-sync-${nextSessionId}-${i}`,
          room: 'requests',
          sessionId: nextSessionId,
          authorName: 'You',
          authorRole: `Session ${nextSessionId}`,
          initials: 'YO',
          timestamp: 'Synced',
          content: userMsg.content,
          helpfulCount: 1,
          replies: aiMsg
            ? [
                {
                  id: `rep-sync-${nextSessionId}-${i}`,
                  authorName: 'Research Assistant',
                  authorRole: `Session ${nextSessionId}`,
                  initials: 'RA',
                  timestamp: 'Synced',
                  isCuratorNote: true,
                  content: aiMsg.content,
                },
              ]
            : [],
        });
      }
      if (importedThreads.length > 0) {
        setThreads((prev) => [...prev, ...importedThreads]);
      }
    } catch {
      // Ignore history sync errors when switching sessions
    }
  };

  const handleResetSession = async () => {
    const nextSession = `commons-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      await fetch(`${API_BASE}/api/sessions/${encodeURIComponent(sessionId)}`, { method: 'DELETE' });
    } catch {
      // Ignore cleanup errors
    }
    setSessionId(nextSession);
  };

  const handleToggleHelpful = (threadId: string) => {
    setUpvotedIds((prev) =>
      prev.includes(threadId) ? prev.filter((id) => id !== threadId) : [...prev, threadId]
    );
  };

  const handleExploreCollection = (discipline: Exclude<Discipline, 'All'>) => {
    setActiveSection('papers');
    setSelectedDiscipline(discipline);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <Header
        activeSection={activeSection}
        savedCount={savedIds.length}
        onSelectSection={(sec) => {
          setActiveSection(sec);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onFocusChat={handleFocusChat}
        onOpenMobileChat={() => setIsMobileChatOpen(true)}
      />

      {/* Main 2-Column Editorial Workspace */}
      <div className="flex-1 w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-8 flex flex-col lg:flex-row gap-8 xl:gap-10 items-stretch">
        <ResearchList
          articles={filteredArticles}
          collections={RESEARCH_COLLECTIONS}
          disciplines={DISCIPLINES}
          selectedDiscipline={selectedDiscipline}
          searchQuery={searchQuery}
          sortBy={sortBy}
          activeSection={activeSection}
          savedIds={savedIds}
          onSelectDiscipline={setSelectedDiscipline}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onOpenArticle={setActiveArticle}
          onToggleSave={handleToggleSave}
          onDiscussInChat={handleDiscussInChat}
          onExploreCollection={handleExploreCollection}
        />

        <ChatSidebar
          threads={threads}
          articles={RESEARCH_ARTICLES}
          activeRoom={activeRoom}
          sessionId={sessionId}
          isSubmitting={isSubmitting}
          linkedArticle={linkedChatArticle}
          upvotedIds={upvotedIds}
          composerInputRef={composerInputRef}
          isMobileOpen={isMobileChatOpen}
          onCloseMobile={() => setIsMobileChatOpen(false)}
          onChangeRoom={setActiveRoom}
          onChangeSessionId={handleChangeSessionId}
          onResetSession={handleResetSession}
          onClearLinkedArticle={() => setLinkedChatArticle(null)}
          onSelectLinkedArticle={setLinkedChatArticle}
          onOpenArticle={setActiveArticle}
          onSubmitThread={handleSubmitThread}
          onRetryThread={handleRetryThread}
          onSubmitReply={handleSubmitReply}
          onToggleHelpful={handleToggleHelpful}
        />
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5E0D5] bg-[#F5F2EA]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-sm font-semibold text-[#1C1917]">Colloquium</span>
            <span aria-hidden="true">·</span>
            <span>Independent Research Archive & Inquiry Commons</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Colloquium Editorial Press</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => {
                setActiveSection('papers');
                setSelectedDiscipline('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] transition-colors"
            >
              All Monographs
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection('collections');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#1C1917] transition-colors"
            >
              Syllabi
            </button>
            <button
              type="button"
              onClick={() => {
                setThreads(INITIAL_CHAT_THREADS);
                setUpvotedIds([]);
              }}
              className="hover:text-[#1C1917] transition-colors"
            >
              Reset Commons Feed
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Floating Commons Toggle Button */}
      <div className="fixed bottom-4 right-4 z-30 lg:hidden">
        <button
          type="button"
          onClick={() => setIsMobileChatOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#1E3A8A] text-[#FAF8F4] rounded-md shadow-lg hover:bg-[#172D6E] transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Open Commons ({threads.length})</span>
        </button>
      </div>

      {/* Full Paper Reader Modal */}
      <ArticleModal
        article={activeArticle}
        isSaved={activeArticle ? savedIds.includes(activeArticle.id) : false}
        onClose={() => setActiveArticle(null)}
        onToggleSave={handleToggleSave}
        onDiscussInChat={handleDiscussInChat}
      />
    </div>
  );
}
