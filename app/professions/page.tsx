'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { authors } from '@/lib/data/authors';
import { Search, Briefcase, Users, Crown } from 'lucide-react';

export default function ProfessionsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Group authors by profession
  const professionData = authors.reduce((acc, author) => {
    if (!acc[author.profession]) {
      acc[author.profession] = [];
    }
    acc[author.profession].push(author);
    return acc;
  }, {} as Record<string, typeof authors>);

  // Get profession stats
  const professionStats = Object.entries(professionData).map(([profession, professionAuthors]) => {
    const totalQuotes = professionAuthors.reduce((sum, author) => sum + author.quoteCount, 0);
    return {
      name: profession,
      authors: professionAuthors,
      authorCount: professionAuthors.length,
      totalQuotes,
    };
  }).sort((a, b) => b.totalQuotes - a.totalQuotes);

  const filteredProfessions = searchQuery
    ? professionStats.filter(prof => 
        prof.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prof.authors.some(author => author.name.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : professionStats;

  const professionIcons: Record<string, string> = {
    'Scientist': '🔬',
    'Author': '✍️',
    'Poet': '📝',
    'Leader': '👑',
    'Philosopher': '🤔',
    'Writer': '📚',
    'President': '🏛️',
    'Artist': '🎨',
    'Inventor': '💡',
    'Teacher': '👨‍🏫',
    'Actor': '🎭',
    'Musician': '🎵',
    'Entrepreneur': '💼',
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Briefcase className="w-7 h-7 text-[#337ab7]" />
            Browse Authors by Profession
          </h1>
          <p className="text-sm text-gray-600">
            Discover inspiring quotes from different professions and walks of life
          </p>
        </div>

        {/* Search Bar */}
        <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
          <div className="relative max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search professions or authors..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>
          <div className="mt-3 text-xs text-gray-600">
            Found {filteredProfessions.length} professions with {filteredProfessions.reduce((sum, prof) => sum + prof.authorCount, 0)} authors
          </div>
        </div>

        {/* Professions Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {filteredProfessions.map((profession) => (
            <div key={profession.name} className="bg-[#f5f5f5] border border-gray-300 rounded-lg p-4 hover:bg-gray-50 transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-3xl">
                  {professionIcons[profession.name] || '👤'}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{profession.name}s</h3>
                  <p className="text-xs text-gray-600">
                    {profession.authorCount} {profession.authorCount === 1 ? 'author' : 'authors'}
                  </p>
                </div>
              </div>
              <div className="text-xs text-gray-500 mb-3">
                {profession.totalQuotes} total quotes
              </div>
              <div className="space-y-1">
                {profession.authors.slice(0, 3).map((author) => (
                  <Link
                    key={author.id}
                    href={`/authors/${author.id}`}
                    className="block text-[#337ab7] hover:text-[#23527c] text-sm hover:underline"
                  >
                    {author.name}
                    <span className="text-gray-500 ml-1">({author.quoteCount})</span>
                  </Link>
                ))}
                {profession.authors.length > 3 && (
                  <div className="text-xs text-gray-500 mt-2">
                    +{profession.authors.length - 3} more
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredProfessions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No professions found matching "{searchQuery}"</p>
          </div>
        )}

        {/* Detailed View */}
        <div className="space-y-8">
          {filteredProfessions.map((profession) => (
            <div key={profession.name} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">
                  {professionIcons[profession.name] || '👤'}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">{profession.name}s</h2>
                  <p className="text-gray-600 text-sm">
                    {profession.authorCount} authors • {profession.totalQuotes} quotes
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {profession.authors.map((author) => (
                  <Link
                    key={author.id}
                    href={`/authors/${author.id}`}
                    className="bg-[#f5f5f5] border border-gray-200 rounded p-4 hover:bg-gray-50 transition block"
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
                        <p className="text-xs text-gray-600 mb-2">
                          {author.quoteCount} quotes
                        </p>
                        <p className="text-xs text-gray-500 line-clamp-2">
                          {author.birthDate}{author.deathDate && ` - ${author.deathDate}`}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Popular Professions Summary */}
        <div className="mt-12 pt-6 border-t border-gray-300">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Crown className="w-5 h-5 text-[#337ab7]" />
            Most Quoted Professions
          </h3>
          <div className="flex flex-wrap gap-2">
            {professionStats.slice(0, 8).map((profession) => (
              <div
                key={profession.name}
                className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-sm"
              >
                <span className="font-medium">{profession.name}s</span>
                <span className="text-gray-500 ml-2">({profession.totalQuotes})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}