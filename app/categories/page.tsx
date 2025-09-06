'use client';

import React from 'react';
import Link from 'next/link';
import { getAllCategories, getQuotesByCategory } from '@/lib/data/utils';
import { Grid3x3 } from 'lucide-react';

export default function CategoriesPage() {
  const categories = getAllCategories();

  const categoryData = categories.map(category => {
    const quotes = getQuotesByCategory(category);
    
    const icons: Record<string, string> = {
      inspirational: '✨',
      wisdom: '🧠',
      life: '🌱',
      love: '❤️',
      success: '🏆',
      motivation: '🚀',
      happiness: '😊',
      friendship: '🤝',
      leadership: '👑',
      philosophy: '🤔',
    };

    const colors: Record<string, string> = {
      inspirational: 'from-purple-500 to-pink-500',
      wisdom: 'from-blue-500 to-cyan-500',
      life: 'from-green-500 to-emerald-500',
      love: 'from-pink-500 to-rose-500',
      success: 'from-yellow-500 to-amber-500',
      motivation: 'from-orange-500 to-red-500',
      happiness: 'from-indigo-500 to-purple-500',
      friendship: 'from-teal-500 to-green-500',
      leadership: 'from-gray-700 to-gray-900',
      philosophy: 'from-violet-500 to-purple-500',
    };

    return {
      name: category,
      icon: icons[category] || '📝',
      color: colors[category] || 'from-gray-500 to-gray-700',
      count: quotes.length,
    };
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Grid3x3 className="w-8 h-8 text-purple-600" />
          Quote Categories
        </h1>
        <p className="text-gray-600">
          Explore our collection of quotes organized by theme and topic.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categoryData.map(category => (
          <Link
            key={category.name}
            href={`/categories/${category.name}`}
            className="group transform transition-all hover:scale-105"
          >
            <div className={`bg-gradient-to-br ${category.color} rounded-xl p-6 text-white h-full`}>
              <div className="text-4xl mb-3">{category.icon}</div>
              <h2 className="text-xl font-semibold mb-2 capitalize">
                {category.name}
              </h2>
              <p className="text-white/80">
                {category.count} {category.count === 1 ? 'quote' : 'quotes'}
              </p>
              <div className="mt-4 text-white/60 text-sm">
                Click to explore →
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-white rounded-xl p-8 shadow-lg text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Can't find what you're looking for?
        </h2>
        <p className="text-gray-600 mb-6">
          Use our search feature to find specific quotes or browse all quotes.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/search"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Search Quotes
          </Link>
          <Link
            href="/quotes"
            className="bg-white text-purple-600 border-2 border-purple-600 px-6 py-3 rounded-lg hover:bg-purple-50 transition-colors"
          >
            Browse All Quotes
          </Link>
        </div>
      </div>
    </div>
  );
}