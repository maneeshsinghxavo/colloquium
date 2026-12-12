import React, { useState } from 'react';
import { Bookmark, MessageSquare, X, Check } from 'lucide-react';
import { ResearchArticle } from '../types/research';
import { ScientificFigure } from './ScientificFigure';

interface ArticleModalProps {
  article: ResearchArticle | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (articleId: string) => void;
  onDiscussInChat: (article: ResearchArticle) => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  isSaved,
  onClose,
  onToggleSave,
  onDiscussInChat,
}) => {
  const [imgError, setImgError] = useState(false);

  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/45 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-article-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#FAF8F4] border border-[#DFD9CC] rounded-lg shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Action Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E0D5] bg-[#F5F2EA]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#57534E] truncate">
            <span>{article.volume}</span>
            <span aria-hidden="true">·</span>
            <span>doi:{article.doi}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                isSaved
                  ? 'bg-[#1E3A8A]/10 border-[#1E3A8A]/30 text-[#1E3A8A]'
                  : 'bg-white border-[#DFD9CC] text-[#44403C] hover:border-[#A8A092]'
              }`}
            >
              {isSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onDiscussInChat(article);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-[#1E3A8A] text-[#FAF8F4] hover:bg-[#172D6E] transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Discuss in Chat</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close paper reader"
              className="p-1.5 text-[#57534E] hover:text-[#1C1917] rounded-md hover:bg-[#E7E2D8] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Paper Content */}
        <div className="overflow-y-auto editorial-scroll px-6 sm:px-10 py-8">
          <div className="max-w-2xl mx-auto">
            {/* Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] mb-3">
              <span className="font-medium text-[#1E3A8A]">{article.discipline}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.readTimeMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.citationsCount} citations</span>
            </div>

            <h2
              id="modal-article-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight text-balance"
            >
              {article.title}
            </h2>
            <p className="mt-3 text-base text-[#44403C] leading-relaxed">{article.subtitle}</p>

            {/* Authors & Institution */}
            <div className="mt-5 pb-6 border-b border-[#E5E0D5] flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <div>
                <span className="font-medium text-[#1C1917]">{article.authors.join(', ')}</span>
                <span className="text-[#78716C]"> — {article.institution}</span>
              </div>
            </div>

            {/* Visual Figure */}
            <figure className="my-7">
              <div className="w-full aspect-[16/9] rounded-md overflow-hidden border border-[#E5E0D5] bg-[#F3EFE6]">
                {article.imageUrl && !imgError ? (
                  <img
                    src={article.imageUrl}
                    alt={article.imageAlt || article.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : article.diagramType ? (
                  <ScientificFigure type={article.diagramType} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-sm text-[#78716C] font-serif italic">
                    {article.title}
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E]">
                {article.figureCaption}
              </figcaption>
            </figure>

            {/* Abstract with editorial drop cap */}
            <div className="mb-8">
              <h3 className="text-xs font-mono tracking-wider uppercase text-[#78716C] mb-2.5">
                Abstract
              </h3>
              <p className="text-[15px] sm:text-base text-[#292524] leading-[1.75] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#1C1917]">
                {article.abstract}
              </p>
            </div>

            {/* Editorial Pull Quote (top/bottom hairline dividers, no left accent border) */}
            <blockquote className="my-8 py-5 border-y border-[#DFD9CC] text-center">
              <p className="font-serif italic text-xl sm:text-2xl text-[#1C1917] leading-snug text-balance">
                “{article.pullQuote}”
              </p>
            </blockquote>

            {/* Key Empirical Findings */}
            <div className="my-8 bg-[#F4F1EA] border border-[#E5E0D5] rounded-md p-5">
              <h3 className="text-xs font-mono tracking-wider uppercase text-[#57534E] mb-3">
                Principal Findings
              </h3>
              <ul className="space-y-2.5 text-sm text-[#292524] leading-relaxed">
                {article.keyFindings.map((finding, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-[#1E3A8A] mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Methodology */}
            <div className="mb-8">
              <h3 className="text-xs font-mono tracking-wider uppercase text-[#78716C] mb-2">
                Methodology
              </h3>
              <p className="text-[15px] text-[#44403C] leading-relaxed">{article.methodology}</p>
            </div>

            {/* Body Sections */}
            <div className="space-y-7">
              {article.sections.map((section, idx) => (
                <section key={idx}>
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] mb-2.5">
                    {section.heading}
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#292524] leading-[1.75]">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            {/* Footnotes */}
            {article.footnotes.length > 0 && (
              <footer className="mt-10 pt-6 border-t border-[#E5E0D5]">
                <h4 className="text-xs font-mono tracking-wider uppercase text-[#78716C] mb-3">
                  References & Notes
                </h4>
                <ol className="space-y-1.5 text-xs text-[#57534E] leading-relaxed">
                  {article.footnotes.map((note, idx) => (
                    <li key={idx}>{note}</li>
                  ))}
                </ol>
              </footer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
