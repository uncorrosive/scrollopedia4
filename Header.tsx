import React from 'react';

interface HeaderProps {
  onRefresh: () => void;
  isLoading: boolean;
}

const Header: React.FC<HeaderProps> = ({ onRefresh, isLoading }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-paper/90 backdrop-blur-md border-b border-border-subtle py-4 px-6 mb-8 transition-all">
      <div className="max-w-2xl mx-auto flex justify-between items-center">
        <div className="flex items-baseline gap-2 cursor-default select-none">
          <h1 className="font-serif text-2xl font-semibold text-ink tracking-tight">
            Scrollopedia
          </h1>
          <span className="hidden sm:inline-block font-serif italic text-stone-400 text-sm">
            The endless encyclopedia
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onRefresh}
            disabled={isLoading}
            className="flex items-center gap-1.5 text-xs font-sans font-medium text-stone-500 hover:text-stone-800 uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
            title="Shuffle Feed"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className={`w-4 h-4 ${isLoading ? 'animate-spin' : 'group-hover:-rotate-180 transition-transform duration-500'}`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            <span className="hidden sm:inline">Shuffle</span>
          </button>
          
          <div className="h-4 w-px bg-stone-300 hidden sm:block"></div>

          <a 
            href="https://wikipedia.org" 
            target="_blank" 
            rel="noreferrer"
            className="text-xs font-sans text-stone-400 hover:text-stone-600 uppercase tracking-wider hidden sm:block"
          >
            Wiki
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;