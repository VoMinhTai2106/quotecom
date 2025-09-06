'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import QuoteCard from '@/components/quotes/QuoteCard';
import { getQuotesByCategory } from '@/lib/data/utils';
import { authors } from '@/lib/data/authors';
import { QuoteCategory } from '@/lib/types';
import { ArrowLeft, Tag } from 'lucide-react';

export default function CategoryDetailPage() {
  const params = useParams();
  const category = params.category as QuoteCategory;
  
  const quotes = getQuotesByCategory(category);
  const quotesWithAuthors = quotes.map(quote => ({
    ...quote,
    author: authors.find(a => a.id === quote.authorId)
  }));

  const categoryInfo: Record<string, { icon: string; color: string; description: string }> = {
    inspirational: {
      icon: '✨',
      color: 'from-purple-500 to-pink-500',
      description: 'Quotes that uplift your spirit and inspire you to reach for your dreams.'
    },
    wisdom: {
      icon: '🧠',
      color: 'from-blue-500 to-cyan-500',
      description: 'Timeless wisdom and insights from the world\'s greatest thinkers.'
    },
    life: {
      icon: '🌱',
      color: 'from-green-500 to-emerald-500',
      description: 'Reflections on life, its meaning, and how to live it well.'
    },
    love: {
      icon: '❤️',
      color: 'from-pink-500 to-rose-500',
      description: 'Beautiful thoughts on love, relationships, and human connection.'
    },
    success: {
      icon: '🏆',
      color: 'from-yellow-500 to-amber-500',
      description: 'Insights on achievement, ambition, and reaching your goals.'
    },
    motivation: {
      icon: '🚀',
      color: 'from-orange-500 to-red-500',
      description: 'Powerful words to fuel your drive and keep you moving forward.'
    },
    happiness: {
      icon: '😊',
      color: 'from-indigo-500 to-purple-500',
      description: 'Thoughts on joy, contentment, and finding happiness in life.'
    },
    friendship: {
      icon: '🤝',
      color: 'from-teal-500 to-green-500',
      description: 'Celebrating the bonds of friendship and human connection.'
    },
    leadership: {
      icon: '👑',
      color: 'from-gray-700 to-gray-900',
      description: 'Wisdom on leading others and making a positive impact.'
    },
    philosophy: {
      icon: '🤔',
      color: 'from-violet-500 to-purple-500',
      description: 'Deep philosophical thoughts on existence and human nature.'
    },
  };

  const info = categoryInfo[category] || {
    icon: '📝',
    color: 'from-gray-500 to-gray-700',
    description: 'Explore quotes in this category.'
  };

  if (!quotes.length) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Category Not Found</h1>
          <p className="text-gray-600 mb-8">The category you're looking for doesn't exist.</p>
          <Link href="/categories" className="text-purple-600 hover:text-purple-700">
            View all categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link 
        href="/categories"
        className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Categories
      </Link>

      <div className={`bg-gradient-to-br ${info.color} rounded-2xl p-8 text-white mb-8`}>
        <div className="flex items-start gap-4">
          <div className="text-5xl">{info.icon}</div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2 capitalize flex items-center gap-2">
              <Tag className="w-8 h-8" />
              {category} Quotes
            </h1>
            <p className="text-white/90 text-lg mb-4">
              {info.description}
            </p>
            <p className="text-white/75">
              {quotesWithAuthors.length} quotes in this category
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quotesWithAuthors.map(quote => (
          <QuoteCard key={quote.id} quote={quote} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Explore More Categories
        </h3>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(categoryInfo)
            .filter(cat => cat !== category)
            .slice(0, 5)
            .map(cat => (
              <Link
                key={cat}
                href={`/categories/${cat}`}
                className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors capitalize"
              >
                {cat}
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}