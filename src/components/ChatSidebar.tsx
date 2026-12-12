import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  CornerDownRight,
  Paperclip,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { ChatRoom, ChatThread, ResearchArticle } from '../types/research';
import { STARTER_PROMPTS } from '../data/researchData';

interface ChatSidebarProps {
  threads: ChatThread[];
  articles: ResearchArticle[];
  activeRoom: ChatRoom;
  sessionId: string;
  isSubmitting: boolean;
  linkedArticle: ResearchArticle | null;
  upvotedIds: string[];
  composerInputRef: React.RefObject<HTMLTextAreaElement | null>;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onChangeRoom: (room: ChatRoom) => void;
  onChangeSessionId: (sessionId: string) => void;
  onResetSession: () => void;
  onClearLinkedArticle: () => void;
  onSelectLinkedArticle: (article: ResearchArticle) => void;
  onOpenArticle: (article: ResearchArticle) => void;
  onSubmitThread: (content: string, room: Exclude<ChatRoom, 'all'>, articleId?: string) => void;
  onRetryThread: (threadId: string) => void;
  onSubmitReply: (threadId: string, content: string) => void;
  onToggleHelpful: (threadId: string) => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  threads,
  articles,
  activeRoom,
  sessionId,
  isSubmitting,
  linkedArticle,
  upvotedIds,
  composerInputRef,
  isMobileOpen,
  onCloseMobile,
  onChangeRoom,
  onChangeSessionId,
  onResetSession,
  onClearLinkedArticle,
  onSelectLinkedArticle,
  onOpenArticle,
  onSubmitThread,
  onRetryThread,
  onSubmitReply,
  onToggleHelpful,
}) => {
  const [messageText, setMessageText] = useState('');
  const [postRoom, setPostRoom] = useState<Exclude<ChatRoom, 'all'>>('requests');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [showPaperPicker, setShowPaperPicker] = useState(false);
  const [editingSession, setEditingSession] = useState(false);
  const [sessionDraft, setSessionDraft] = useState(sessionId);

  const feedEndRef = useRef<HTMLDivElement>(null);

  const visibleThreads =
    activeRoom === 'all' ? threads : threads.filter((t) => t.room === activeRoom);

  useEffect(() => {
    if (activeRoom !== 'all') {
      setPostRoom(activeRoom);
    }
  }, [activeRoom]);

  useEffect(() => {
    setSessionDraft(sessionId);
  }, [sessionId]);

  const handleSendMain = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = messageText.trim();
    if (!trimmed || isSubmitting) return;
    onSubmitThread(trimmed, postRoom, linkedArticle?.id);
    setMessageText('');
    setShowPaperPicker(false);
    setTimeout(() => {
      feedEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 60);
  };

  const handleSendReply = (e: React.FormEvent, threadId: string) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onSubmitReply(threadId, trimmed);
    setReplyText('');
    setReplyingToId(null);
  };

  const handleSessionCommit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sessionDraft.trim().replace(/[^a-zA-Z0-9_-]/g, '') || 'commons-1';
    onChangeSessionId(cleaned);
    setEditingSession(false);
  };

  const getArticleById = (id?: string) =>
    id ? articles.find((a) => a.id === id) : undefined;

  const sidebarBody = (
    <aside
      aria-label="Curious Commons research inquiry chat"
      className="flex flex-col h-full bg-[#F6F3EC] border border-[#E5E0D5] rounded-lg overflow-hidden"
    >
      {/* Sidebar Header */}
      <div className="px-4 pt-4 pb-3 bg-white border-b border-[#E5E0D5]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#1C1917]">
              Curious Commons
            </h2>
            <p className="text-xs text-[#57534E]">
              Ask for papers, methods, and curious threads
            </p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close inquiry sidebar"
            className="lg:hidden p-1.5 text-[#57534E] hover:text-[#1C1917] rounded-md hover:bg-[#F3EFE6]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Session ID Switcher */}
        <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#57534E]">
          {editingSession ? (
            <form onSubmit={handleSessionCommit} className="flex items-center gap-1.5 flex-1">
              <input
                type="text"
                value={sessionDraft}
                onChange={(e) => setSessionDraft(e.target.value)}
                aria-label="Session ID"
                placeholder="session-id"
                autoFocus
                className="flex-1 min-w-0 px-2 py-0.5 text-[11px] font-mono bg-[#FAF8F4] border border-[#DFD9CC] rounded text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              />
              <button
                type="submit"
                className="px-2 py-0.5 text-[11px] font-medium bg-[#1E3A8A] text-[#FAF8F4] rounded whitespace-nowrap"
              >
                Use
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setEditingSession(true)}
              className="font-mono text-[11px] text-[#57534E] hover:text-[#1E3A8A] truncate transition-colors"
              title="Switch conversation session ID"
            >
              Session: {sessionId}
            </button>
          )}
          <button
            type="button"
            onClick={onResetSession}
            className="inline-flex items-center gap-1 text-[11px] text-[#78716C] hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0"
            title="Clear current session memory"
          >
            <RotateCcw className="w-3 h-3" />
            <span>New session</span>
          </button>
        </div>

        {/* Segmented Room Filter Tabs */}
        <div
          className="mt-2.5 grid grid-cols-3 gap-1 p-1 bg-[#F2EEE5] rounded-md"
          role="tablist"
          aria-label="Chat channels"
        >
          {(
            [
              { id: 'all', label: 'All Inquiries' },
              { id: 'requests', label: 'Paper Requests' },
              { id: 'salon', label: 'Open Salon' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeRoom === tab.id}
              onClick={() => onChangeRoom(tab.id)}
              className={`px-2 py-1.5 text-[11px] font-medium rounded transition-colors whitespace-nowrap truncate ${
                activeRoom === tab.id
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Thread Feed */}
      <div className="flex-1 overflow-y-auto editorial-scroll px-4 py-4 space-y-4">
        {visibleThreads.map((thread) => {
          const refPaper = getArticleById(thread.referencedArticleId);
          const isUpvoted = upvotedIds.includes(thread.id);

          return (
            <div
              key={thread.id}
              className="bg-white border border-[#E5E0D5] rounded-md p-3.5 space-y-3"
            >
              {/* Thread Author Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-[#EAE4D7] text-[#292524] text-[11px] font-medium flex items-center justify-center shrink-0">
                    {thread.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#1C1917] truncate">
                      {thread.authorName}
                    </div>
                    <div className="text-[11px] text-[#78716C] truncate">
                      {thread.authorRole} · {thread.room === 'requests' ? 'Paper Request' : 'Open Salon'}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[#78716C] tabular-nums shrink-0">
                  {thread.timestamp}
                </span>
              </div>

              {/* Question Body */}
              <p className="text-[13px] text-[#292524] leading-relaxed whitespace-pre-wrap">
                {thread.content}
              </p>

              {/* Referenced Paper Link Card */}
              {refPaper && (
                <button
                  type="button"
                  onClick={() => onOpenArticle(refPaper)}
                  className="w-full text-left p-2.5 bg-[#FAF8F4] border border-[#E5E0D5] hover:border-[#1E3A8A]/50 rounded transition-colors flex items-start gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#1E3A8A] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-[#78716C] truncate">
                      {refPaper.discipline} · doi:{refPaper.doi}
                    </div>
                    <div className="text-xs font-serif font-semibold text-[#1C1917] line-clamp-1">
                      {refPaper.title}
                    </div>
                  </div>
                </button>
              )}

              {/* Pending / Error States */}
              {thread.pending && (
                <div className="pt-2 border-t border-[#EFECE4] pl-3 text-xs text-[#57534E] italic">
                  Querying research desk…
                </div>
              )}

              {thread.error && (
                <div className="pt-2 border-t border-[#EFECE4] flex items-center justify-between gap-2 text-xs text-[#9A3412]">
                  <span className="leading-snug">{thread.error}</span>
                  <button
                    type="button"
                    onClick={() => onRetryThread(thread.id)}
                    className="px-2 py-1 text-[11px] font-medium border border-[#9A3412]/40 rounded hover:bg-[#9A3412]/10 shrink-0"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Thread Actions */}
              <div className="flex items-center justify-between pt-1 text-[11px] text-[#57534E]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleHelpful(thread.id)}
                    className={`inline-flex items-center gap-1 font-medium transition-colors tabular-nums ${
                      isUpvoted ? 'text-[#1E3A8A]' : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <ArrowUp className="w-3 h-3" />
                    <span>Helpful · {thread.helpfulCount + (isUpvoted ? 1 : 0)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setReplyingToId(replyingToId === thread.id ? null : thread.id)
                    }
                    className="inline-flex items-center gap-1 font-medium hover:text-[#1C1917] transition-colors"
                  >
                    <CornerDownRight className="w-3 h-3" />
                    <span>Reply</span>
                  </button>
                </div>
                <span className="font-mono text-[#A8A092] tabular-nums">
                  {thread.replies.length} {thread.replies.length === 1 ? 'note' : 'notes'}
                </span>
              </div>

              {/* Nested Replies */}
              {thread.replies.length > 0 && (
                <div className="pt-2.5 border-t border-[#EFECE4] space-y-2.5">
                  {thread.replies.map((reply) => {
                    const cited = getArticleById(reply.citedArticleId);
                    return (
                      <div key={reply.id} className="pl-3 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <div className="truncate">
                            <span className="font-semibold text-[#1C1917]">
                              {reply.authorName}
                            </span>
                            <span className="text-[#78716C]">
                              {' '}
                              · {reply.isCuratorNote ? reply.authorRole : reply.authorRole}
                            </span>
                          </div>
                          <span className="font-mono text-[#A8A092] tabular-nums shrink-0">
                            {reply.timestamp}
                          </span>
                        </div>
                        <p className="text-xs text-[#44403C] leading-relaxed whitespace-pre-wrap">
                          {reply.content}
                        </p>
                        {cited && (
                          <button
                            type="button"
                            onClick={() => onOpenArticle(cited)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1E3A8A] hover:underline"
                          >
                            <BookOpen className="w-3 h-3" />
                            <span className="truncate max-w-[240px]">Open: {cited.title}</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Inline Reply Composer */}
              {replyingToId === thread.id && (
                <form
                  onSubmit={(e) => handleSendReply(e, thread.id)}
                  className="pt-2 border-t border-[#EFECE4] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Add a follow-up query..."
                    autoFocus
                    className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-[#FAF8F4] border border-[#DFD9CC] rounded text-[#1C1917] placeholder:text-[#A8A092] focus:outline-none focus:border-[#1E3A8A]"
                  />
                  <button
                    type="submit"
                    disabled={!replyText.trim() || isSubmitting}
                    className="px-2.5 py-1.5 text-xs font-medium bg-[#1E3A8A] text-[#FAF8F4] rounded disabled:opacity-40 hover:bg-[#172D6E] transition-colors shrink-0"
                  >
                    Ask
                  </button>
                </form>
              )}
            </div>
          );
        })}
        <div ref={feedEndRef} />
      </div>

      {/* Bottom Inquiry Composer */}
      <div className="p-3.5 bg-white border-t border-[#E5E0D5] space-y-2.5">
        {/* Starter prompts when box is empty and no paper linked */}
        {!messageText && !linkedArticle && (
          <div className="space-y-1">
            <span className="text-[11px] font-mono text-[#78716C]">Quick inquiries</span>
            <div className="flex flex-col gap-1">
              {STARTER_PROMPTS.slice(0, 2).map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setMessageText(prompt);
                    composerInputRef.current?.focus();
                  }}
                  className="text-left text-[11px] text-[#57534E] hover:text-[#1E3A8A] bg-[#FAF8F4] hover:bg-[#F3EFE6] border border-[#E5E0D5] rounded px-2.5 py-1.5 transition-colors line-clamp-1"
                >
                  “{prompt}”
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Linked Paper Banner */}
        {linkedArticle && (
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[#FAF8F4] border border-[#1E3A8A]/30 rounded text-xs">
            <div className="flex items-center gap-1.5 min-w-0">
              <BookOpen className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" />
              <span className="truncate text-[#1C1917] font-medium">
                Ref: {linkedArticle.title}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearLinkedArticle}
              aria-label="Remove paper reference"
              className="text-[#78716C] hover:text-[#1C1917] shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Paper Attachment Dropdown */}
        {showPaperPicker && !linkedArticle && (
          <div className="max-h-36 overflow-y-auto editorial-scroll border border-[#E5E0D5] rounded bg-[#FAF8F4] divide-y divide-[#EFECE4]">
            {articles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => {
                  onSelectLinkedArticle(art);
                  setShowPaperPicker(false);
                }}
                className="w-full text-left px-2.5 py-1.5 text-xs hover:bg-[#F2EEE5] transition-colors truncate block text-[#292524]"
              >
                {art.title}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSendMain} className="space-y-2">
          <textarea
            ref={composerInputRef}
            rows={2}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMain(e);
              }
            }}
            placeholder="Ask for a study, question a finding, or spark a tangent..."
            aria-label="Ask a research question"
            className="w-full px-3 py-2 text-[13px] bg-[#FAF8F4] border border-[#DFD9CC] rounded-md text-[#1C1917] placeholder:text-[#A8A092] resize-none focus:outline-none focus:border-[#1E3A8A] transition-colors"
          />

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPaperPicker((v) => !v)}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-[#57534E] hover:text-[#1C1917] border border-[#E5E0D5] rounded transition-colors whitespace-nowrap shrink-0"
              >
                <Paperclip className="w-3 h-3" />
                <span>Cite Paper</span>
              </button>

              <select
                value={postRoom}
                onChange={(e) => setPostRoom(e.target.value as Exclude<ChatRoom, 'all'>)}
                aria-label="Select channel"
                className="text-[11px] font-medium text-[#57534E] bg-transparent border border-[#E5E0D5] rounded px-2 py-1 focus:outline-none focus:border-[#1E3A8A]"
              >
                <option value="requests">Paper Request</option>
                <option value="salon">Open Salon</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={!messageText.trim() || isSubmitting}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#1E3A8A] text-[#FAF8F4] rounded-md hover:bg-[#172D6E] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{isSubmitting ? 'Sending...' : 'Post'}</span>
              <Send className="w-3 h-3" />
            </button>
          </div>
        </form>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <div className="hidden lg:block w-[380px] xl:w-[410px] shrink-0">
        <div className="sticky top-24 h-[calc(100vh-7.5rem)]">{sidebarBody}</div>
      </div>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex justify-end bg-[#1C1917]/40 backdrop-blur-[1px]"
          onClick={onCloseMobile}
        >
          <div
            className="w-full max-w-md h-full p-3 bg-[#FAF8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarBody}
          </div>
        </div>
      )}
    </>
  );
};
