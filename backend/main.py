import os
import re
from collections import OrderedDict
from typing import Optional

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_openai import ChatOpenAI
from pydantic import BaseModel, Field

load_dotenv()

OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"
DEFAULT_MODEL = os.environ.get("OPENROUTER_MODEL", "openrouter/free")
MAX_SESSIONS = 200
MAX_MESSAGES_PER_SESSION = 40

SYSTEM_MESSAGE = (
    "You're a helpful AI assistant in Colloquium, an editorial research archive and inquiry commons. "
    "Answer questions clearly, thoughtfully, and accurately."
)

app = FastAPI(title="Colloquium Inquiry API", version="1.0.0")

allowed_origins = [
    origin
    for origin in [
        os.environ.get("APP_URL"),
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]
    if origin
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Content-Type"],
)

chat_prompt = ChatPromptTemplate.from_messages(
    [
        ("system", SYSTEM_MESSAGE),
        MessagesPlaceholder(variable_name="chat_history"),
        ("human", "{user_message}"),
    ]
)

# Bounded in-memory session store: { session_id: InMemoryChatMessageHistory }
store: OrderedDict[str, InMemoryChatMessageHistory] = OrderedDict()


def sanitize_session_id(raw: Optional[str]) -> str:
    if not raw:
        return "default"
    cleaned = re.sub(r"[^a-zA-Z0-9_-]", "", raw.strip())
    return cleaned[:64] or "default"


def get_or_create_history(session_id: str) -> InMemoryChatMessageHistory:
    if session_id not in store:
        if len(store) >= MAX_SESSIONS:
            store.popitem(last=False)
        store[session_id] = InMemoryChatMessageHistory()
    else:
        store.move_to_end(session_id)
    return store[session_id]


class ArticleContext(BaseModel):
    title: Optional[str] = Field(default=None, max_length=240)
    doi: Optional[str] = Field(default=None, max_length=80)
    abstract: Optional[str] = Field(default=None, max_length=1200)


class QueryRequest(BaseModel):
    session_id: Optional[str] = "default"
    user_message: str = Field(..., min_length=1, max_length=4000)
    article_context: Optional[ArticleContext] = None


@app.get("/api/health")
def health():
    return {"status": "ok", "provider": "openrouter", "framework": "fastapi"}


@app.post("/api/query")
def query_llm(payload: QueryRequest):
    session_id = sanitize_session_id(payload.session_id)
    user_message = payload.user_message.strip()

    if not user_message:
        raise HTTPException(status_code=400, detail="user_message must not be empty.")

    chat_history = get_or_create_history(session_id)

    if user_message.upper() in {"STOP", "EXIT", "END"}:
        return {
            "session_id": session_id,
            "query": user_message,
            "response": "Session ended. Start a new query or switch sessions anytime.",
            "ended": True,
            "history_length": len(chat_history.messages),
        }

    api_key = os.environ.get("OPENROUTER_API_KEY", "").strip()
    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="OPENROUTER_API_KEY is not configured in environment variables.",
        )

    prompt_text = user_message
    if payload.article_context and payload.article_context.title:
        ctx = payload.article_context
        doi_part = f" (doi:{ctx.doi})" if ctx.doi else ""
        prompt_text = (
            f'[Referenced Paper: "{ctx.title}"{doi_part}]\n'
            f"Abstract: {ctx.abstract or ''}\n\n"
            f"User Question: {user_message}"
        )

    llm = ChatOpenAI(
        model=DEFAULT_MODEL,
        api_key=api_key,
        base_url=OPENROUTER_BASE_URL,
        default_headers={
            "HTTP-Referer": os.environ.get("APP_URL", "http://localhost:3000"),
            "X-Title": "Colloquium",
        },
    )

    chain = chat_prompt | llm | StrOutputParser()

    try:
        output = chain.invoke(
            {
                "user_message": prompt_text,
                "chat_history": chat_history.messages,
            }
        )
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"OpenRouter request failed: {exc}") from exc

    chat_history.add_user_message(prompt_text)
    chat_history.add_ai_message(output)

    if len(chat_history.messages) > MAX_MESSAGES_PER_SESSION:
        chat_history.messages = chat_history.messages[-MAX_MESSAGES_PER_SESSION:]

    return {
        "session_id": session_id,
        "query": user_message,
        "response": output,
        "model": DEFAULT_MODEL,
        "ended": False,
        "history_length": len(chat_history.messages),
    }


@app.get("/api/sessions/{session_id}/history")
def get_session_history(session_id: str):
    clean_id = sanitize_session_id(session_id)
    history = store.get(clean_id)
    if not history:
        return {"session_id": clean_id, "history_length": 0, "messages": []}

    return {
        "session_id": clean_id,
        "history_length": len(history.messages),
        "messages": [
            {"role": "assistant" if m.type == "ai" else "user", "content": m.content}
            for m in history.messages
        ],
    }


@app.delete("/api/sessions/{session_id}")
def clear_session(session_id: str):
    clean_id = sanitize_session_id(session_id)
    store.pop(clean_id, None)
    return {"ok": True, "session_id": clean_id}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )