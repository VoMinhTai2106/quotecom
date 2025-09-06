'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { authors } from '@/lib/data/authors';
import { Search, ChevronRight } from 'lucide-react';

export default function AuthorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBy, setFilterBy] = useState<'all' | 'profession'>('all');

  const professions = [...new Set(authors.map(a => a.profession))].sort();

  const filteredAuthors = authors.filter(author =>
    author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    author.biography.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedByLetter = filteredAuthors.reduce((acc, author) => {
    const letter = author.name[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(author);
    return acc;
  }, {} as Record<string, typeof authors>);

  const groupedByProfession = filteredAuthors.reduce((acc, author) => {
    if (!acc[author.profession]) acc[author.profession] = [];
    acc[author.profession].push(author);
    return acc;
  }, {} as Record<string, typeof authors>);

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Authors</h1>
          <p className="text-sm text-gray-600">
            Browse {authors.length} famous authors and their quotes
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search authors..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterBy('all')}
                className={`px-4 py-2 text-sm rounded ${
                  filterBy === 'all' 
                    ? 'bg-[#337ab7] text-white' 
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                A-Z
              </button>
              <button
                onClick={() => setFilterBy('profession')}
                className={`px-4 py-2 text-sm rounded ${
                  filterBy === 'profession' 
                    ? 'bg-[#337ab7] text-white' 
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                By Profession
              </button>
            </div>
          </div>
          <div className="mt-3 text-xs text-gray-600">
            Showing {filteredAuthors.length} of {authors.length} authors
          </div>
        </div>

        {/* Alphabet Navigation */}
        {filterBy === 'all' && (
          <div className="mb-4 pb-3 border-b border-gray-300">
            <div className="flex flex-wrap gap-1">
              {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter => (
                <button
                  key={letter}
                  onClick={() => {
                    const element = document.getElementById(`letter-${letter}`);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  disabled={!groupedByLetter[letter]}
                  className={`px-2 py-1 text-sm font-bold ${
                    groupedByLetter[letter] 
                      ? 'text-[#337ab7] hover:text-[#23527c]' 
                      : 'text-gray-300 cursor-not-allowed'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Authors List */}
        {filterBy === 'all' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.keys(groupedByLetter)
              .sort()
              .map(letter => (
                <div key={letter} id={`letter-${letter}`}>
                  <h3 className="font-bold text-lg text-gray-800 mb-3 pb-2 border-b border-gray-200">
                    {letter}
                  </h3>
                  <div className="space-y-3">
                    {groupedByLetter[letter]
                      .sort((a, b) => a.name.localeCompare(b.name))
                      .map(author => (
                        <div key={author.id} className="border-b border-gray-100 pb-2">
                          <Link
                            href={`/authors/${author.id}`}
                            className="block hover:bg-gray-50 p-2 -m-2 rounded"
                          >
                            <div className="flex items-start gap-3">
                              <img 
                                src={author.photo} 
                                alt={author.name}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                              <div className="flex-1">
                                <h4 className="text-[#337ab7] hover:text-[#23527c] font-semibold text-sm">
                                  {author.name}
                                  {author.verified && (
                                    <span className="text-blue-500 ml-1 text-xs">✓</span>
                                  )}
                                </h4>
                                <p className="text-xs text-gray-600">
                                  {author.profession} • {author.quoteCount} quotes
                                </p>
                                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                  {author.birthDate}{author.deathDate && ` - ${author.deathDate}`}
                                </p>
                              </div>
                            </div>
                          </Link>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {professions.map(profession => (
              <div key={profession}>
                <h3 className="font-bold text-lg text-gray-800 mb-3 pb-2 border-b border-gray-200">
                  {profession}s
                </h3>
                <div className="space-y-2">
                  {groupedByProfession[profession]
                    ?.sort((a, b) => a.name.localeCompare(b.name))
                    .map(author => (
                      <Link
                        key={author.id}
                        href={`/authors/${author.id}`}
                        className="block text-[#337ab7] hover:text-[#23527c] text-sm py-1 hover:underline"
                      >
                        <ChevronRight className="inline w-3 h-3 mr-1 text-gray-400" />
                        {author.name}
                        <span className="text-gray-500 ml-2 text-xs">
                          ({author.quoteCount})
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredAuthors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No authors found matching "{searchQuery}"</p>
          </div>
        )}

        {/* Popular Authors Section */}
        <div className="mt-12 pt-6 border-t border-gray-300">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Most Quoted Authors</h2>
          <div className="flex flex-wrap gap-2">
            {authors
              .sort((a, b) => b.quoteCount - a.quoteCount)
              .slice(0, 10)
              .map(author => (
                <Link
                  key={author.id}
                  href={`/authors/${author.id}`}
                  className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100"
                >
                  {author.name} ({author.quoteCount})
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}