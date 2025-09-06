'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getFeaturedQuote, getRandomQuote, getPopularQuotes } from '@/lib/data/utils';
import { Calendar, Star, Shuffle, Heart, Share2 } from 'lucide-react';

export default function QuoteOfTheDayPage() {
  const [dailyQuote, setDailyQuote] = useState(getFeaturedQuote());
  const [isLiked, setIsLiked] = useState(false);
  const relatedQuotes = getPopularQuotes(6);

  const handleNewQuote = () => {
    setDailyQuote(getRandomQuote());
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Quote of the Day',
        text: `"${dailyQuote.text}" - ${dailyQuote.author?.name}`,
        url: window.location.href,
      });
    } else {
      const text = `"${dailyQuote.text}" - ${dailyQuote.author?.name}`;
      navigator.clipboard.writeText(`${text}\n\nFrom: ${window.location.href}`);
      alert('Quote copied to clipboard!');
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
        
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
            <Calendar className="w-8 h-8 text-[#337ab7]" />
            Quote of the Day
          </h1>
          <p className="text-gray-600">
            Start your day with inspiration and wisdom
          </p>
        </div>

        {/* Featured Quote */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border border-gray-200 rounded-xl p-8 mb-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-6xl text-[#337ab7] mb-4">"</div>
            <blockquote className="text-2xl md:text-3xl font-serif text-gray-800 mb-6 leading-relaxed">
              {dailyQuote.text}
            </blockquote>
            {dailyQuote.author && (
              <div className="mb-6">
                <Link 
                  href={`/authors/${dailyQuote.authorId}`}
                  className="text-xl text-[#337ab7] hover:text-[#23527c] font-semibold"
                >
                  — {dailyQuote.author.name}
                </Link>
                {dailyQuote.source && (
                  <p className="text-gray-600 text-sm mt-2">
                    Source: {dailyQuote.source}
                  </p>
                )}
              </div>
            )}
            
            {/* Action Buttons */}
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  isLiked ? 'bg-red-500 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'
                } border border-gray-300`}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                {isLiked ? 'Loved' : 'Love it'}
              </button>
              
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 bg-white text-gray-600 rounded-lg border border-gray-300 hover:bg-gray-50 transition"
              >
                <Share2 className="w-5 h-5" />
                Share
              </button>
              
              <button
                onClick={handleNewQuote}
                className="flex items-center gap-2 px-4 py-2 bg-[#337ab7] text-white rounded-lg hover:bg-[#23527c] transition"
              >
                <Shuffle className="w-5 h-5" />
                New Quote
              </button>
            </div>
          </div>
        </div>

        {/* Quote Details */}
        {dailyQuote.category && (
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 mb-8">
            <h3 className="text-lg font-semibold mb-4">About This Quote</h3>
            <div className="flex flex-wrap gap-4 items-center">
              <div>
                <span className="text-gray-500 text-sm">Category: </span>
                <Link 
                  href={`/categories/${dailyQuote.category}`}
                  className="text-[#337ab7] hover:text-[#23527c] font-medium capitalize"
                >
                  {dailyQuote.category}
                </Link>
              </div>
              {dailyQuote.tags && dailyQuote.tags.length > 0 && (
                <div>
                  <span className="text-gray-500 text-sm">Tags: </span>
                  <div className="inline-flex flex-wrap gap-1">
                    {dailyQuote.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded capitalize"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>❤️ {dailyQuote.likes}</span>
                <span>📤 {dailyQuote.shares}</span>
              </div>
            </div>
          </div>
        )}

        {/* More Quotes */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#337ab7]" />
            More Inspiring Quotes
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedQuotes.slice(0, 6).map((quote) => (
              <Link
                key={quote.id}
                href={`/quote/${quote.id}`}
                className="bg-[#f5f5f5] border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition block"
              >
                <blockquote className="text-gray-700 text-sm mb-3 italic">
                  "{quote.text.slice(0, 120)}{quote.text.length > 120 ? '...' : ''}"
                </blockquote>
                {quote.author && (
                  <div className="text-[#337ab7] hover:text-[#23527c] text-sm font-medium">
                    — {quote.author.name}
                  </div>
                )}
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link 
              href="/quotes"
              className="text-[#337ab7] hover:text-[#23527c] font-medium"
            >
              Browse All Quotes →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}