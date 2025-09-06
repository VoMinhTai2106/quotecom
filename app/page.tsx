'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getFeaturedQuote, getPopularQuotes, getPopularAuthors, getRandomQuote } from '@/lib/data/utils';
import { ArrowRight, ChevronRight, Calendar, TrendingUp, Users, Star } from 'lucide-react';

export default function Home() {
  const [featuredQuote] = useState(getFeaturedQuote());
  const popularQuotes = getPopularQuotes(5);
  const popularAuthors = getPopularAuthors(10);

  const popularTopics = [
    'Motivational', 'Inspirational', 'Life', 'Love', 'Success', 
    'Wisdom', 'Friendship', 'Happiness', 'Leadership', 'Philosophy',
    'Positive', 'Humor', 'Change', 'Faith', 'Dreams'
  ];

  const todaysBirthdays = [
    { name: 'Albert Einstein', year: 1879, profession: 'Physicist' },
    { name: 'Maya Angelou', year: 1928, profession: 'Poet' },
    { name: 'Mark Twain', year: 1835, profession: 'Author' }
  ];

  const inTheNews = [
    'Elon Musk', 'Taylor Swift', 'Joe Biden', 'Donald Trump', 'Oprah Winfrey'
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            
            {/* Quote of the Day */}
            <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
              <h2 className="text-lg font-bold text-[#337ab7] mb-3 flex items-center">
                <Star className="w-5 h-5 mr-2" />
                Quote of the Day
              </h2>
              <blockquote className="text-base text-gray-800 mb-3 italic">
                "{featuredQuote.text}"
              </blockquote>
              {featuredQuote.author && (
                <div className="text-sm">
                  <Link href={`/authors/${featuredQuote.authorId}`} className="text-[#337ab7] hover:text-[#23527c] font-semibold">
                    {featuredQuote.author.name}
                  </Link>
                  {featuredQuote.source && (
                    <span className="text-gray-600 ml-2">- {featuredQuote.source}</span>
                  )}
                </div>
              )}
            </div>

            {/* Popular Topics */}
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-3 pb-2 border-b border-gray-300">Popular Topics</h2>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                {popularTopics.map(topic => (
                  <Link 
                    key={topic}
                    href={`/topics/${topic.toLowerCase()}`}
                    className="text-[#337ab7] hover:text-[#23527c] text-sm py-1 hover:underline"
                  >
                    {topic}
                  </Link>
                ))}
              </div>
              <Link href="/topics" className="text-[#337ab7] hover:text-[#23527c] text-sm mt-3 inline-block">
                View All Topics →
              </Link>
            </div>

            {/* Popular Authors */}
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-3 pb-2 border-b border-gray-300">Popular Authors</h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                {popularAuthors.map(author => (
                  <Link 
                    key={author.id}
                    href={`/authors/${author.id}`}
                    className="text-[#337ab7] hover:text-[#23527c] text-sm hover:underline flex items-center"
                  >
                    <ChevronRight className="w-3 h-3 mr-1 text-gray-400" />
                    {author.name}
                  </Link>
                ))}
              </div>
              <Link href="/authors" className="text-[#337ab7] hover:text-[#23527c] text-sm mt-3 inline-block">
                View All Authors →
              </Link>
            </div>

            {/* Top Quotes */}
            <div className="mb-6">
              <h2 className="text-lg font-bold mb-3 pb-2 border-b border-gray-300">Top Quotes</h2>
              <div className="space-y-4">
                {popularQuotes.slice(0, 3).map((quote, index) => (
                  <div key={quote.id} className="border-l-3 border-[#337ab7] pl-3">
                    <blockquote className="text-sm text-gray-700 italic mb-1">
                      "{quote.text}"
                    </blockquote>
                    {quote.author && (
                      <Link 
                        href={`/authors/${quote.authorId}`}
                        className="text-[#337ab7] hover:text-[#23527c] text-sm font-semibold"
                      >
                        - {quote.author.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
              <Link href="/quotes" className="text-[#337ab7] hover:text-[#23527c] text-sm mt-3 inline-block">
                View More Quotes →
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            
            {/* Today's Birthdays */}
            <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
              <h3 className="text-base font-bold mb-3 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-[#337ab7]" />
                Today's Birthdays
              </h3>
              <div className="space-y-2">
                {todaysBirthdays.map((person, index) => (
                  <div key={index} className="text-sm">
                    <Link href={`/authors/${person.name.toLowerCase().replace(' ', '-')}`} 
                          className="text-[#337ab7] hover:text-[#23527c] font-semibold">
                      {person.name}
                    </Link>
                    <span className="text-gray-600 text-xs block">
                      {person.year} - {person.profession}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* In The News */}
            <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
              <h3 className="text-base font-bold mb-3 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2 text-[#337ab7]" />
                In The News
              </h3>
              <div className="space-y-1">
                {inTheNews.map((person, index) => (
                  <Link 
                    key={index}
                    href={`/authors/${person.toLowerCase().replace(' ', '-')}`}
                    className="text-[#337ab7] hover:text-[#23527c] text-sm block hover:underline"
                  >
                    {person}
                  </Link>
                ))}
              </div>
            </div>

            {/* Picture Quotes */}
            <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
              <h3 className="text-base font-bold mb-3">Picture Quotes</h3>
              <div className="grid grid-cols-2 gap-2">
                {popularQuotes.slice(0, 4).map((quote, i) => (
                  <Link key={quote.id} href={`/quote/${quote.id}`} className="bg-gradient-to-br from-blue-500 to-purple-600 h-20 rounded flex items-center justify-center text-xs text-white p-2 hover:from-blue-600 hover:to-purple-700 transition-all">
                    <div className="text-center">
                      <div className="font-semibold">{quote.text.slice(0, 30)}...</div>
                      <div className="text-white/80 text-xs">— {quote.author?.name}</div>
                    </div>
                  </Link>
                ))}
              </div>
              <Link href="/quotes" className="text-[#337ab7] hover:text-[#23527c] text-sm mt-2 inline-block">
                View All Quotes →
              </Link>
            </div>

            {/* Browse By */}
            <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4">
              <h3 className="text-base font-bold mb-3">Browse Quotes By</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <Link href="/topics" className="text-[#337ab7] hover:text-[#23527c] hover:underline">
                    Topics
                  </Link>
                </li>
                <li>
                  <Link href="/authors" className="text-[#337ab7] hover:text-[#23527c] hover:underline">
                    Authors
                  </Link>
                </li>
                <li>
                  <Link href="/professions" className="text-[#337ab7] hover:text-[#23527c] hover:underline">
                    Professions
                  </Link>
                </li>
                <li>
                  <Link href="/birthdays" className="text-[#337ab7] hover:text-[#23527c] hover:underline">
                    Birthdays
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}