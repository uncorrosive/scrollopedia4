import React from 'react';
import { WikiPage } from '../types';

interface ArticleCardProps {
  article: WikiPage;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  
  const handleClick = () => {
    window.open(article.fullurl, '_blank', 'noopener,noreferrer');
  };

  return (
    <article 
      onClick={handleClick}
      className="w-full max-w-2xl mx-auto mb-16 bg-white border border-border-subtle shadow-sm hover:shadow-md transition-shadow duration-500 ease-in-out cursor-pointer overflow-hidden group"
    >
      {/* Image Section - Only renders if thumbnail exists */}
      {article.thumbnail && (
        <div className="w-full h-64 sm:h-80 md:h-96 overflow-hidden bg-stone-100 relative border-b border-border-subtle">
           {/* Image: "Editorial, encyclopedia-style" */}
          <img 
            src={article.thumbnail.source} 
            alt={`Illustration for ${article.title}`}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02] filter sepia-[0.1] contrast-[0.95]"
            loading="lazy"
          />
          {/* Subtle noise/texture overlay for archival feel could go here, but keeping it clean for performance */}
        </div>
      )}

      {/* Text Section */}
      <div className="p-8 sm:p-10 flex flex-col gap-4">
        <h2 className="text-3xl sm:text-4xl font-serif font-medium text-ink leading-tight tracking-tight group-hover:text-black transition-colors">
          {article.title}
        </h2>
        
        {/* Divider */}
        <div className="w-12 h-px bg-stone-300 my-2"></div>

        <p className="font-serif text-lg sm:text-xl text-ink-light leading-relaxed antialiased">
          {article.extract}
        </p>
        
        <div className="pt-4 flex items-center text-xs font-sans text-stone-400 uppercase tracking-widest font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Read Entry &rarr;
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
