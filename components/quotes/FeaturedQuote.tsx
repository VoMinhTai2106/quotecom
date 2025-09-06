import React from 'react';
import Link from 'next/link';
import { Quote } from '@/lib/types';
import { Heart, Share2, RefreshCw } from 'lucide-react';

interface FeaturedQuoteProps {
  quote: Quote;
  onRefresh?: () => void;
}

export default function FeaturedQuote({ quote, onRefresh }: FeaturedQuoteProps) {
  return (
    <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-2xl shadow-xl p-8 md:p-12">
      <div className="absolute top-4 right-4">
        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
          Quote of the Day
        </span>
      </div>
      
      <blockquote className="text-2xl md:text-4xl font-light mb-8 leading-relaxed">
        "{quote.text}"
      </blockquote>
      
      {quote.author && (
        <Link 
          href={`/authors/${quote.authorId}`}
          className="inline-flex items-center gap-4 mb-6 hover:opacity-90 transition-opacity"
        >
          <img 
            src={quote.author.photo} 
            alt={quote.author.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-white/50"
          />
          <div>
            <p className="font-semibold text-lg">{quote.author.name}</p>
            {quote.source && (
              <p className="text-white/80 text-sm">{quote.source}</p>
            )}
          </div>
        </Link>
      )}
      
      <div className="flex items-center justify-between pt-6 border-t border-white/20">
        <div className="flex gap-3">
          {quote.tags.slice(0, 3).map(tag => (
            <span 
              key={tag}
              className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="flex gap-4">
          <button className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
            <Heart className="w-6 h-6" />
            <span>{quote.likes}</span>
          </button>
          <button className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
            <Share2 className="w-6 h-6" />
            <span>{quote.shares}</span>
          </button>
          {onRefresh && (
            <button 
              onClick={onRefresh}
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            >
              <RefreshCw className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}