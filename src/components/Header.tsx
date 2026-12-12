import React from 'react';

interface HeaderProps {
  activeSection: 'papers' | 'collections' | 'saved';
  savedCount: number;
  onSelectSection: (section: 'papers' | 'collections' | 'saved') => void;
  onFocusChat: () => void;
  onOpenMobileChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  savedCount,
  onSelectSection,
  onFocusChat,
  onOpenMobileChat,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E5E0D5]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection('papers');
          }}
          className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
        >
          Colloquium
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
          <button
            type="button"
            onClick={() => onSelectSection('papers')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
              activeSection === 'papers'
                ? 'text-[#1C1917] border-[#1E3A8A]'
                : 'border-transparent hover:text-[#1C1917] hover:border-[#D6D0C4]'
            }`}
          >
            Recent Papers
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('collections')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
              activeSection === 'collections'
                ? 'text-[#1C1917] border-[#1E3A8A]'
                : 'border-transparent hover:text-[#1C1917] hover:border-[#D6D0C4]'
            }`}
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => onSelectSection('saved')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b tabular-nums ${
              activeSection === 'saved'
                ? 'text-[#1C1917] border-[#1E3A8A]'
                : 'border-transparent hover:text-[#1C1917] hover:border-[#D6D0C4]'
            }`}
          >
            Reading List ({savedCount})
          </button>
          <button
            type="button"
            onClick={onFocusChat}
            className="whitespace-nowrap shrink-0 py-1 transition-colors border-b border-transparent hover:text-[#1C1917] hover:border-[#D6D0C4]"
          >
            Submit Inquiry
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenMobileChat();
              onFocusChat();
            }}
            className="px-4 py-2 text-xs font-medium text-[#FAF8F4] bg-[#1E3A8A] rounded-md hover:bg-[#172D6E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Ask a Question
          </button>
        </div>
      </div>
    </header>
  );
};
