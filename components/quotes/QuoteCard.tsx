import React from 'react';
import Link from 'next/link';
import { Quote } from '@/lib/types';
import { Heart, Share2 } from 'lucide-react';

interface QuoteCardProps {
  quote: Quote;
  showAuthor?: boolean;
  className?: string;
}

export default function QuoteCard({ quote, showAuthor = true, className = '' }: QuoteCardProps) {
  return (
    <Link href={`/quote/${quote.id}`} className="block">
      <div className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer ${className}`}>
        <blockquote className="text-lg md:text-xl text-gray-800 mb-4 leading-relaxed">
          "{quote.text}"
        </blockquote>
      
      {showAuthor && quote.author && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img 
              src={quote.author.photo} 
              alt={quote.author.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-gray-900">{quote.author.name}</p>
              {quote.source && (
                <p className="text-sm text-gray-500">{quote.source}</p>
              )}
            </div>
          </div>
          {quote.author.verified && (
            <span className="text-blue-500 text-sm">✓ Verified</span>
          )}
        </div>
      )}
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex gap-2">
          {quote.tags.slice(0, 3).map(tag => (
            <span 
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors">
            <Heart className="w-5 h-5" />
            <span className="text-sm">{quote.likes}</span>
          </button>
          <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm">{quote.shares}</span>
          </button>
        </div>
      </div>
    </Link>
  );
}