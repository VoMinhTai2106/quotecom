'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { quotes } from '@/lib/data/quotes';
import { authors } from '@/lib/data/authors';
import { QuoteCategory } from '@/lib/types';
import { getAllCategories } from '@/lib/data/utils';
import { Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import SimpleQuoteCard from '@/components/quotes/SimpleQuoteCard';

export default function QuotesPage() {
  const [selectedCategory, setSelectedCategory] = useState<QuoteCategory | 'all'>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const quotesPerPage = 20;

  const categories = getAllCategories();

  const filteredQuotes = selectedCategory === 'all' 
    ? quotes 
    : quotes.filter(q => q.category === selectedCategory);

  const sortedQuotes = [...filteredQuotes].sort((a, b) => {
    if (sortBy === 'popular') {
      return (b.likes + b.shares) - (a.likes + a.shares);
    }
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  const quotesWithAuthors = sortedQuotes.map(quote => ({
    ...quote,
    author: authors.find(a => a.id === quote.authorId)
  }));

  const totalPages = Math.ceil(quotesWithAuthors.length / quotesPerPage);
  const startIndex = (currentPage - 1) * quotesPerPage;
  const displayedQuotes = quotesWithAuthors.slice(startIndex, startIndex + quotesPerPage);

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Browse Quotes</h1>
          <p className="text-sm text-gray-600">
            Explore our collection of {quotes.length} inspiring quotes
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex items-center gap-2 flex-1">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value as QuoteCategory | 'all');
                  setCurrentPage(1);
                }}
                className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm bg-white"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'recent' | 'popular')}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm bg-white"
            >
              <option value="popular">Most Popular</option>
              <option value="recent">Most Recent</option>
            </select>
          </div>
          
          <div className="mt-3 text-xs text-gray-600">
            Showing {startIndex + 1}-{Math.min(startIndex + quotesPerPage, quotesWithAuthors.length)} of {quotesWithAuthors.length} quotes
            {selectedCategory !== 'all' && ` in ${selectedCategory}`}
          </div>
        </div>

        {/* Quotes List */}
        <div className="space-y-4 mb-8">
          {displayedQuotes.map((quote, index) => (
            <Link key={quote.id} href={`/quote/${quote.id}`} className="block">
              <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 hover:bg-gray-50 cursor-pointer transition">
                <div className="flex items-start gap-4">
                  <div className="text-2xl text-gray-400 font-serif mt-1">"</div>
                  <div className="flex-1">
                    <blockquote className="text-gray-700 mb-3">
                      {quote.text}
                    </blockquote>
                  {quote.author && (
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[#337ab7] font-semibold text-sm">
                          {quote.author.name}
                        </span>
                        {quote.source && (
                          <span className="text-gray-500 ml-2 text-xs">- {quote.source}</span>
                        )}
                      </div>
                      <div className="flex gap-4 text-xs text-gray-500">
                        <button className="hover:text-[#337ab7]">
                          ♥ {quote.likes}
                        </button>
                        <button className="hover:text-[#337ab7]">
                          ↗ Share
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pb-8">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            
            <div className="flex gap-1">
              {currentPage > 2 && (
                <>
                  <button
                    onClick={() => setCurrentPage(1)}
                    className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 text-sm"
                  >
                    1
                  </button>
                  {currentPage > 3 && <span className="px-2 py-2 text-gray-500">...</span>}
                </>
              )}
              
              {[...Array(totalPages)]
                .map((_, i) => i + 1)
                .filter(page => 
                  page === currentPage || 
                  page === currentPage - 1 || 
                  page === currentPage + 1
                )
                .map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded text-sm ${
                      currentPage === page 
                        ? 'bg-[#337ab7] text-white' 
                        : 'border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              
              {currentPage < totalPages - 1 && (
                <>
                  {currentPage < totalPages - 2 && <span className="px-2 py-2 text-gray-500">...</span>}
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 text-sm"
                  >
                    {totalPages}
                  </button>
                </>
              )}
            </div>
            
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 text-sm"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Related Links */}
        <div className="border-t border-gray-300 pt-6">
          <h3 className="font-bold text-gray-700 mb-3">Browse By Category</h3>
          <div className="flex flex-wrap gap-2">
            {categories.slice(0, 12).map(category => (
              <a
                key={category}
                href={`/categories/${category}`}
                className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100"
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}