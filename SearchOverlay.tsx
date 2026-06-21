import { useState } from 'react';
import { JournalArticle, Currency } from '../types';
import { JOURNAL_ARTICLES } from '../data';
import { Search, X, ArrowUpRight } from 'lucide-react';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  onProductClick: (product: any) => void;
  onJournalTabClick: () => void;
}

export default function SearchOverlay({
  isOpen,
  onClose,
  currency,
  onProductClick,
  onJournalTabClick,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matchingArticles = JOURNAL_ARTICLES.filter(
    (j) =>
      j.title.toLowerCase().includes(query.toLowerCase()) ||
      j.summary.toLowerCase().includes(query.toLowerCase())
  );

  const handleArticleClick = () => {
    onJournalTabClick();
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex flex-col bg-white animate-[fadeIn_0.22s_ease-out]"
      id="search-overlay-fullscreen"
    >
      {/* Search Header Bar */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-8 border-b border-gray-100 flex items-center justify-between h-20">
        <div className="flex-1 flex items-center gap-3">
          <Search className="w-5 h-5 text-gray-400 stroke-[1.5]" />
          <input
            type="text"
            placeholder="TYPE TO REVEAL COORDINATES..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-base sm:text-lg text-black outline-none border-none tracking-[0.1em] font-light placeholder-gray-300 uppercase"
            autoFocus
            id="search-fullscreen-input"
          />
        </div>

        <button
          onClick={onClose}
          className="text-gray-400 hover:text-black p-2 transition-colors focus:outline-none"
          id="close-search-overlay-btn"
          aria-label="Close search overlay"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main search results area */}
      <div className="flex-1 overflow-y-auto bg-gray-50/35">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 py-10 sm:py-14 space-y-6">
          <h3 className="text-[10px] tracking-[0.3em] uppercase font-bold text-gray-400 pb-2 border-b border-gray-100 font-sans select-none">
            Matched Dissertations ({matchingArticles.length})
          </h3>

          {matchingArticles.length === 0 ? (
            <p className="text-xs text-gray-400 font-light italic">No essays matching that query...</p>
          ) : (
            <div className="space-y-4">
              {matchingArticles.map((art) => (
                <div
                  key={art.id}
                  onClick={handleArticleClick}
                  className="border border-gray-100 bg-white p-6 cursor-pointer hover:border-black hover:shadow-md transition-all group"
                >
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#020e23] border border-[#020e23]/30 px-1.5 py-0.5">
                    {art.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 uppercase mt-2 group-hover:text-black flex items-center gap-1">
                    <span>{art.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-[11px] text-gray-400 font-light mt-1.5 leading-relaxed">
                    {art.summary}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
