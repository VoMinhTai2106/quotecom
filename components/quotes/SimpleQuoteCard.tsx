import React from 'react';
import Link from 'next/link';
import { Quote } from '@/lib/types';

interface SimpleQuoteCardProps {
  quote: Quote;
  showAuthor?: boolean;
  className?: string;
}

export default function SimpleQuoteCard({ quote, showAuthor = true, className = '' }: SimpleQuoteCardProps) {
  return (
    <Link href={`/quote/${quote.id}`} className="block">
      <div className={`bg-white border border-gray-200 rounded p-4 hover:bg-gray-50 transition-colors cursor-pointer ${className}`}>
        <blockquote className="text-sm text-gray-700 mb-2">
          "{quote.text}"
        </blockquote>
      
      {showAuthor && quote.author && (
        <div className="text-sm">
          <span className="text-[#337ab7] font-medium">
            {quote.author.name}
          </span>
          {quote.source && (
            <span className="text-gray-500 ml-2 text-xs">- {quote.source}</span>
          )}
        </div>
      )}
      
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
        <div className="flex gap-2">
          {quote.tags.slice(0, 2).map(tag => (
            <span 
              key={tag}
              className="text-xs text-gray-500"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="flex gap-3 text-xs text-gray-500">
          <button className="hover:text-[#337ab7]">
            ♥ {quote.likes}
          </button>
          <button className="hover:text-[#337ab7]">
            ↗ Share
          </button>
        </div>
      </div>
    </Link>
  );
}