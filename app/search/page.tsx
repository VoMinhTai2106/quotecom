'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { searchQuotes, searchAuthors } from '@/lib/data/utils';
import { Search as SearchIcon, ChevronRight } from 'lucide-react';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [searchType, setSearchType] = useState<'all' | 'quotes' | 'authors'>('all');
  
  const foundQuotes = searchQuery ? searchQuotes(searchQuery) : [];
  const foundAuthors = searchQuery ? searchAuthors(searchQuery) : [];

  useEffect(() => {
    setSearchQuery(initialQuery);
  }, [initialQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Search</h1>
          <p className="text-sm text-gray-600">
            Search through thousands of quotes and authors
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
          <form onSubmit={handleSearch}>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search quotes or authors..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm"
                  autoFocus
                />
                <SearchIcon className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSearchType('all')}
                  className={`px-4 py-2 text-sm rounded ${
                    searchType === 'all' 
                      ? 'bg-[#337ab7] text-white' 
                      : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setSearchType('quotes')}
                  className={`px-4 py-2 text-sm rounded ${
                    searchType === 'quotes' 
                      ? 'bg-[#337ab7] text-white' 
                      : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Quotes
                </button>
                <button
                  type="button"
                  onClick={() => setSearchType('authors')}
                  className={`px-4 py-2 text-sm rounded ${
                    searchType === 'authors' 
                      ? 'bg-[#337ab7] text-white' 
                      : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  Authors
                </button>
              </div>
            </div>
          </form>

          {searchQuery && (
            <div className="mt-3 text-xs text-gray-600">
              Found {searchType === 'quotes' ? foundQuotes.length : searchType === 'authors' ? foundAuthors.length : foundQuotes.length + foundAuthors.length} results for "{searchQuery}"
            </div>
          )}
        </div>

        {searchQuery ? (
          <>
            {/* Quotes Results */}
            {(searchType === 'all' || searchType === 'quotes') && foundQuotes.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300">
                  Quotes ({foundQuotes.length})
                </h2>
                <div className="space-y-4">
                  {foundQuotes.slice(0, searchType === 'all' ? 5 : undefined).map(quote => (
                    <div key={quote.id} className="bg-[#f5f5f5] border border-gray-300 rounded p-4 hover:bg-gray-50">
                      <blockquote className="text-gray-700 mb-2">
                        "{quote.text}"
                      </blockquote>
                      {quote.author && (
                        <div className="flex items-center justify-between">
                          <Link 
                            href={`/authors/${quote.authorId}`}
                            className="text-[#337ab7] hover:text-[#23527c] font-semibold text-sm"
                          >
                            - {quote.author.name}
                          </Link>
                          <div className="flex gap-3 text-xs text-gray-500">
                            <span>♥ {quote.likes}</span>
                            <span>↗ {quote.shares}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                {searchType === 'all' && foundQuotes.length > 5 && (
                  <button
                    onClick={() => setSearchType('quotes')}
                    className="mt-4 text-[#337ab7] hover:text-[#23527c] text-sm"
                  >
                    View all {foundQuotes.length} quotes →
                  </button>
                )}
              </div>
            )}

            {/* Authors Results */}
            {(searchType === 'all' || searchType === 'authors') && foundAuthors.length > 0 && (
              <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300">
                  Authors ({foundAuthors.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {foundAuthors.slice(0, searchType === 'all' ? 6 : undefined).map(author => (
                    <Link
                      key={author.id}
                      href={`/authors/${author.id}`}
                      className="bg-[#f5f5f5] border border-gray-300 rounded p-4 hover:bg-gray-50 block"
                    >
                      <div className="flex items-start gap-3">
                        <img 
                          src={author.photo} 
                          alt={author.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-[#337ab7] hover:text-[#23527c] font-semibold text-sm">
                            {author.name}
                            {author.verified && (
                              <span className="text-blue-500 ml-1 text-xs">✓</span>
                            )}
                          </h3>
                          <p className="text-xs text-gray-600">
                            {author.profession} • {author.quoteCount} quotes
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                {searchType === 'all' && foundAuthors.length > 6 && (
                  <button
                    onClick={() => setSearchType('authors')}
                    className="mt-4 text-[#337ab7] hover:text-[#23527c] text-sm"
                  >
                    View all {foundAuthors.length} authors →
                  </button>
                )}
              </div>
            )}

            {/* No Results */}
            {foundQuotes.length === 0 && foundAuthors.length === 0 && (
              <div className="text-center py-12 bg-[#f5f5f5] border border-gray-300 rounded">
                <SearchIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg mb-2">No results found</p>
                <p className="text-gray-400 text-sm">Try searching with different keywords</p>
              </div>
            )}
          </>
        ) : (
          /* Empty State */
          <div className="text-center py-12 bg-[#f5f5f5] border border-gray-300 rounded">
            <SearchIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg mb-2">Start typing to search</p>
            <p className="text-gray-400 text-sm">Search for quotes, authors, or topics</p>
          </div>
        )}

        {/* Popular Searches */}
        <div className="mt-12 pt-6 border-t border-gray-300">
          <h3 className="font-bold text-gray-700 mb-3">Popular Searches</h3>
          <div className="flex flex-wrap gap-2">
            {['Love', 'Life', 'Motivational', 'Success', 'Happiness', 'Inspirational', 'Wisdom', 'Friendship'].map(term => (
              <button
                key={term}
                onClick={() => setSearchQuery(term.toLowerCase())}
                className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}