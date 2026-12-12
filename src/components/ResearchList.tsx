import React, { useState } from 'react';
import { Bookmark, Check, MessageSquare, Search, ArrowUpRight } from 'lucide-react';
import { Discipline, ResearchArticle, ResearchCollection } from '../types/research';
import { ScientificFigure } from './ScientificFigure';

interface ResearchListProps {
  articles: ResearchArticle[];
  collections: ResearchCollection[];
  disciplines: Discipline[];
  selectedDiscipline: Discipline;
  searchQuery: string;
  sortBy: 'latest' | 'citations';
  activeSection: 'papers' | 'collections' | 'saved';
  savedIds: string[];
  onSelectDiscipline: (discipline: Discipline) => void;
  onSearchChange: (q: string) => void;
  onSortChange: (sort: 'latest' | 'citations') => void;
  onOpenArticle: (article: ResearchArticle) => void;
  onToggleSave: (articleId: string) => void;
  onDiscussInChat: (article: ResearchArticle) => void;
  onExploreCollection: (discipline: Exclude<Discipline, 'All'>) => void;
}

const ArticleThumbnail: React.FC<{ article: ResearchArticle; lead?: boolean }> = ({
  article,
  lead = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (article.imageUrl && !imgFailed) {
    return (
      <img
        src={article.imageUrl}
        alt={article.imageAlt || article.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
          lead ? 'aspect-[16/9]' : 'aspect-[4/3]'
        }`}
      />
    );
  }

  if (article.diagramType) {
    return <ScientificFigure type={article.diagramType} />;
  }

  return (
    <div className="w-full h-full bg-[#F3EFE6] flex items-center justify-center p-5 text-center">
      <span className="font-serif italic text-sm text-[#78716C]">{article.discipline}</span>
    </div>
  );
};

export const ResearchList: React.FC<ResearchListProps> = ({
  articles,
  collections,
  disciplines,
  selectedDiscipline,
  searchQuery,
  sortBy,
  activeSection,
  savedIds,
  onSelectDiscipline,
  onSearchChange,
  onSortChange,
  onOpenArticle,
  onToggleSave,
  onDiscussInChat,
  onExploreCollection,
}) => {
  const leadArticle =
    activeSection === 'papers' &&
    selectedDiscipline === 'All' &&
    searchQuery.trim() === '' &&
    sortBy === 'latest'
      ? articles.find((a) => a.featured) || articles[0]
      : null;

  const listArticles = leadArticle
    ? articles.filter((a) => a.id !== leadArticle.id)
    : articles;

  return (
    <main id="top" className="flex-1 min-w-0">
      {/* Masthead & Controls */}
      <section className="pb-6 border-b border-[#E5E0D5]">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-mono tracking-wider uppercase text-[#78716C]">
            Volume XIV · Winter 2026 Archive
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight text-balance">
            {activeSection === 'saved'
              ? 'Your Saved Reading List'
              : activeSection === 'collections'
              ? 'Curated Research Collections'
              : 'Recent Research & Open Inquiries'}
          </h1>
          <p className="text-[15px] text-[#57534E] max-w-2xl leading-relaxed">
            {activeSection === 'saved'
              ? 'Monographs and empirical papers you bookmarked for deeper study and discussion.'
              : activeSection === 'collections'
              ? 'Thematic reading syllabi assembled by field researchers and curious contributors.'
              : 'Peer-reviewed monographs, field telemetry, and historical investigations—paired with an open commons where curious readers ask questions.'}
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        {activeSection !== 'collections' && (
          <div className="mt-6 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search papers, authors, DOIs, or topics..."
                  aria-label="Search research articles"
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#DFD9CC] rounded-md text-[#1C1917] placeholder:text-[#A8A092] focus:outline-none focus:border-[#1E3A8A] transition-colors"
                />
              </div>

              {/* Sort Segmented Control */}
              <div className="flex items-center gap-1 p-1 bg-[#F2EEE5] border border-[#E5E0D5] rounded-md self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => onSortChange('latest')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    sortBy === 'latest'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Latest
                </button>
                <button
                  type="button"
                  onClick={() => onSortChange('citations')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    sortBy === 'citations'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Most Cited
                </button>
              </div>
            </div>

            {/* Discipline Filter Tabs */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Filter by discipline"
            >
              {disciplines.map((discipline) => {
                const active = selectedDiscipline === discipline;
                return (
                  <button
                    key={discipline}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectDiscipline(discipline)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1E3A8A] border-[#1E3A8A] text-[#FAF8F4]'
                        : 'bg-transparent border-[#E5E0D5] text-[#57534E] hover:border-[#C5BEB0] hover:text-[#1C1917]'
                    }`}
                  >
                    {discipline}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Collections View */}
      {activeSection === 'collections' ? (
        <section className="py-8 space-y-6">
          <div className="grid grid-cols-1 gap-5">
            {collections.map((col) => (
              <article
                key={col.id}
                className="bg-white border border-[#E5E0D5] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="space-y-2 max-w-xl">
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-mono text-[#1E3A8A]">Collection {col.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{col.discipline}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{col.paperCount} papers</span>
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {col.title}
                  </h2>
                  <p className="text-sm text-[#57534E] leading-relaxed">{col.summary}</p>
                  <p className="text-xs text-[#78716C]">Curated by {col.curator}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onExploreCollection(col.discipline)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#1E3A8A] border border-[#1E3A8A]/30 rounded-md hover:bg-[#1E3A8A] hover:text-[#FAF8F4] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <span>Browse Discipline</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* Tier 1: Lead Monograph Spotlight */}
          {leadArticle && (
            <section className="py-8 border-b border-[#E5E0D5]">
              <article className="group bg-white border border-[#E5E0D5] rounded-lg overflow-hidden">
                <div className="grid grid-cols-1 xl:grid-cols-12 items-stretch">
                  <div
                    className="xl:col-span-6 bg-[#F3EFE6] overflow-hidden cursor-pointer"
                    onClick={() => onOpenArticle(leadArticle)}
                  >
                    <ArticleThumbnail article={leadArticle} lead />
                  </div>
                  <div className="xl:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div>
                      {/* Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] mb-3">
                        <span className="font-medium text-[#1E3A8A]">{leadArticle.discipline}</span>
                        <span aria-hidden="true">·</span>
                        <span>Featured Monograph</span>
                        <span aria-hidden="true">·</span>
                        <span>{leadArticle.publishedDate}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{leadArticle.readTimeMinutes} min read</span>
                      </div>

                      <h2
                        onClick={() => onOpenArticle(leadArticle)}
                        className="font-serif text-2xl sm:text-[26px] font-semibold text-[#1C1917] leading-snug text-balance cursor-pointer group-hover:text-[#1E3A8A] transition-colors"
                      >
                        {leadArticle.title}
                      </h2>

                      <p className="mt-3 text-sm text-[#44403C] leading-relaxed line-clamp-3">
                        {leadArticle.abstract}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] pt-3 border-t border-[#EFECE4]">
                        <span>
                          <strong className="font-medium text-[#1C1917]">
                            {leadArticle.authors.join(', ')}
                          </strong>{' '}
                          · {leadArticle.institution}
                        </span>
                        <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                          {leadArticle.citationsCount} citations
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(leadArticle)}
                          className="px-4 py-2 text-xs font-medium bg-[#1C1917] text-[#FAF8F4] rounded-md hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0"
                        >
                          Read Full Paper
                        </button>
                        <button
                          type="button"
                          onClick={() => onDiscussInChat(leadArticle)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FAF8F4] border border-[#DFD9CC] text-[#1C1917] rounded-md hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Ask in Chat</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSave(leadArticle.id)}
                          aria-label={
                            savedIds.includes(leadArticle.id)
                              ? 'Remove from reading list'
                              : 'Save to reading list'
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                            savedIds.includes(leadArticle.id)
                              ? 'bg-[#1E3A8A]/10 border-[#1E3A8A]/30 text-[#1E3A8A]'
                              : 'bg-transparent border-[#E5E0D5] text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {savedIds.includes(leadArticle.id) ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                          <span>{savedIds.includes(leadArticle.id) ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </section>
          )}

          {/* Tier 2: Recent Research Articles List */}
          <section className="py-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xs font-mono tracking-wider uppercase text-[#78716C]">
                {leadArticle ? 'Recent Publications' : 'Matching Papers'} ({listArticles.length})
              </h2>
              <span className="text-xs font-mono text-[#A8A092]">Open Access Archive</span>
            </div>

            {listArticles.length === 0 ? (
              <div className="bg-white border border-[#E5E0D5] rounded-lg p-10 text-center">
                <p className="font-serif text-lg text-[#1C1917]">
                  {activeSection === 'saved'
                    ? 'Your reading list is currently empty.'
                    : 'No research papers match this filter.'}
                </p>
                <p className="mt-1.5 text-sm text-[#57534E]">
                  {activeSection === 'saved'
                    ? 'Bookmark any monograph from the archive to keep it ready for later study.'
                    : 'Try clearing your search query or switching back to All disciplines.'}
                </p>
                {(selectedDiscipline !== 'All' || searchQuery !== '') && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectDiscipline('All');
                      onSearchChange('');
                    }}
                    className="mt-4 px-4 py-2 text-xs font-medium bg-[#1E3A8A] text-[#FAF8F4] rounded-md hover:bg-[#172D6E] transition-colors"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-[#E5E0D5] border-y border-[#E5E0D5] bg-white rounded-lg border">
                {listArticles.map((article) => {
                  const isSaved = savedIds.includes(article.id);
                  return (
                    <article
                      key={article.id}
                      className="group p-5 sm:p-6 flex flex-col sm:flex-row gap-5 hover:bg-[#FCFBF8] transition-colors"
                    >
                      {/* Thumbnail / Inline Diagram */}
                      <div
                        onClick={() => onOpenArticle(article)}
                        className="w-full sm:w-48 md:w-52 shrink-0 aspect-[4/3] rounded-md overflow-hidden border border-[#E5E0D5] bg-[#F4F1EA] cursor-pointer"
                      >
                        <ArticleThumbnail article={article} />
                      </div>

                      {/* Article Body */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                        <div>
                          {/* Clean Unboxed Metadata */}
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#57534E] mb-1.5">
                            <span className="font-medium text-[#1E3A8A]">{article.discipline}</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.publishedDate}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-[11px] text-[#78716C] tabular-nums">
                              doi:{article.doi}
                            </span>
                          </div>

                          <h3
                            onClick={() => onOpenArticle(article)}
                            className="font-serif text-xl font-semibold text-[#1C1917] leading-snug text-balance cursor-pointer group-hover:text-[#1E3A8A] transition-colors"
                          >
                            {article.title}
                          </h3>

                          <p className="mt-1.5 text-sm text-[#44403C] leading-relaxed line-clamp-2">
                            {article.abstract}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                          <div className="text-xs text-[#57534E] truncate">
                            <span className="font-medium text-[#292524]">
                              {article.authors.join(', ')}
                            </span>
                            <span className="text-[#78716C]"> · {article.institution}</span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-xs font-mono text-[#78716C] tabular-nums mr-1 hidden md:inline">
                              {article.citationsCount} cited
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenArticle(article)}
                              className="px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#F4F1EA] hover:bg-[#EAE5DA] rounded-md transition-colors whitespace-nowrap shrink-0"
                            >
                              Read Paper
                            </button>
                            <button
                              type="button"
                              onClick={() => onDiscussInChat(article)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:text-[#1E3A8A] border border-[#E5E0D5] hover:border-[#1E3A8A]/40 rounded-md transition-colors whitespace-nowrap shrink-0"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>Ask</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleSave(article.id)}
                              aria-label={isSaved ? 'Remove bookmark' : 'Bookmark paper'}
                              className={`p-1.5 rounded-md border transition-colors ${
                                isSaved
                                  ? 'bg-[#1E3A8A]/10 border-[#1E3A8A]/30 text-[#1E3A8A]'
                                  : 'border-[#E5E0D5] text-[#57534E] hover:text-[#1C1917]'
                              }`}
                            >
                              {isSaved ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Bookmark className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}

      {/* Quiet Collections Strip at bottom of Main Papers view */}
      {activeSection === 'papers' && (
        <section className="pt-6 pb-4 border-t border-[#E5E0D5]">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-serif text-lg font-semibold text-[#1C1917]">
              Curated Reading Syllabi
            </h2>
            <span className="text-xs text-[#78716C]">Interdisciplinary dossiers</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {collections.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => onExploreCollection(col.discipline)}
                className="text-left p-4 bg-white border border-[#E5E0D5] rounded-lg hover:border-[#1E3A8A]/50 transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <span className="text-[11px] font-mono text-[#78716C] tabular-nums">
                    {col.number} · {col.paperCount} papers
                  </span>
                  <h3 className="mt-1 font-serif text-base font-semibold text-[#1C1917]">
                    {col.title}
                  </h3>
                </div>
                <span className="text-xs text-[#1E3A8A] font-medium">Filter archive →</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
