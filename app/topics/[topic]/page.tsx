'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { quotes } from '@/lib/data/quotes';
import { authors } from '@/lib/data/authors';
import { Quote } from '@/lib/types';
import { Search, ArrowLeft, Hash, TrendingUp } from 'lucide-react';
import { notFound } from 'next/navigation';

interface TopicPageProps {
  params: { topic: string };
}

export default function TopicPage({ params }: TopicPageProps) {
  const { topic } = params;
  const [sortBy, setSortBy] = useState<'popular' | 'recent'>('popular');
  const [currentPage, setCurrentPage] = useState(1);
  const quotesPerPage = 12;

  // Normalize topic for search
  const normalizedTopic = topic.toLowerCase().replace(/-/g, ' ');
  const displayTopic = topic.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  // Find quotes that match this topic
  const topicQuotes = quotes.filter(quote => {
    // Check if topic matches tags
    const matchesTags = quote.tags.some(tag => 
      tag.toLowerCase().includes(normalizedTopic) || 
      normalizedTopic.includes(tag.toLowerCase())
    );
    
    // Check if topic matches category
    const matchesCategory = quote.category.toLowerCase().includes(normalizedTopic) ||
      normalizedTopic.includes(quote.category.toLowerCase());
    
    // Check if topic appears in quote text (for broader matching)
    const matchesText = quote.text.toLowerCase().includes(normalizedTopic);
    
    return matchesTags || matchesCategory || matchesText;
  });

  // If no quotes found, return 404
  if (topicQuotes.length === 0) {
    notFound();
  }

  // Add author information and sort
  const quotesWithAuthors = topicQuotes.map(quote => ({
    ...quote,
    author: authors.find(a => a.id === quote.authorId)
  }));

  const sortedQuotes = [...quotesWithAuthors].sort((a, b) => {
    if (sortBy === 'popular') {
      return (b.likes + b.shares) - (a.likes + a.shares);
    }
    return b.createdAt.getTime() - a.createdAt.getTime();
  });

  // Pagination
  const totalPages = Math.ceil(sortedQuotes.length / quotesPerPage);
  const startIndex = (currentPage - 1) * quotesPerPage;
  const displayedQuotes = sortedQuotes.slice(startIndex, startIndex + quotesPerPage);

  // Related topics (based on tags from found quotes)
  const allTags = topicQuotes.flatMap(quote => quote.tags);
  const relatedTopics = [...new Set(allTags)]
    .filter(tag => tag.toLowerCase() !== normalizedTopic)
    .slice(0, 8);

  // Featured authors for this topic
  const authorStats = quotesWithAuthors.reduce((acc, quote) => {
    if (quote.author) {
      if (!acc[quote.author.id]) {
        acc[quote.author.id] = { author: quote.author, count: 0 };
      }
      acc[quote.author.id].count++;
    }
    return acc;
  }, {} as Record<string, { author: any; count: number }>);

  const topAuthors = Object.values(authorStats)
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Page Header */}
        <div className="mb-6">
          <Link 
            href="/topics" 
            className="inline-flex items-center gap-1 text-[#337ab7] hover:text-[#23527c] text-sm mb-3"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Topics
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Hash className="w-8 h-8 text-[#337ab7]" />
            {displayTopic} Quotes
          </h1>
          <p className="text-gray-600">
            {sortedQuotes.length} inspiring quotes about {displayTopic.toLowerCase()}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            
            {/* Filter Bar */}
            <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'popular' | 'recent')}
                    className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm bg-white"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="recent">Most Recent</option>
                  </select>
                </div>
                
                <div className="text-xs text-gray-600">
                  Showing {startIndex + 1}-{Math.min(startIndex + quotesPerPage, sortedQuotes.length)} of {sortedQuotes.length} quotes
                </div>
              </div>
            </div>

            {/* Quotes Grid */}
            <div className="space-y-6 mb-8">
              {displayedQuotes.map((quote) => (
                <Link key={quote.id} href={`/quote/${quote.id}`} className="block">
                  <div className="bg-[#f5f5f5] border border-gray-300 rounded-lg p-6 hover:bg-gray-50 transition cursor-pointer">
                    <blockquote className="text-lg text-gray-700 mb-4 leading-relaxed italic">
                      "{quote.text}"
                    </blockquote>
                  
                  {quote.author && (
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={quote.author.photo} 
                          alt={quote.author.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="text-[#337ab7] font-semibold">
                            {quote.author.name}
                          </div>
                          <div className="text-xs text-gray-500">{quote.author.profession}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>❤️ {quote.likes}</span>
                        <span>📤 {quote.shares}</span>
                        <span className="text-[#337ab7] font-medium text-xs">
                          Click to view →
                        </span>
                      </div>
                    </div>
                  )}
                  
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {quote.tags.slice(0, 4).map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-white border border-gray-300 rounded text-xs text-gray-600"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  Previous
                </button>
                
                <div className="flex gap-1">
                  {[...Array(Math.min(5, totalPages))]
                    .map((_, i) => {
                      const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-3 py-2 rounded text-sm ${
                            currentPage === pageNum 
                              ? 'bg-[#337ab7] text-white' 
                              : 'border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                </div>
                
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            
            {/* Top Authors */}
            {topAuthors.length > 0 && (
              <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
                <h3 className="text-base font-bold mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#337ab7]" />
                  Top Authors
                </h3>
                <div className="space-y-2">
                  {topAuthors.map(({ author, count }) => (
                    <Link
                      key={author.id}
                      href={`/authors/${author.id}`}
                      className="flex items-center gap-2 text-sm hover:bg-white p-2 rounded transition"
                    >
                      <img 
                        src={author.photo} 
                        alt={author.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="text-[#337ab7] hover:text-[#23527c] font-medium">
                          {author.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {count} {count === 1 ? 'quote' : 'quotes'}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Related Topics */}
            {relatedTopics.length > 0 && (
              <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4">
                <h3 className="text-base font-bold mb-3">Related Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {relatedTopics.map(relatedTopic => (
                    <Link
                      key={relatedTopic}
                      href={`/topics/${relatedTopic.toLowerCase().replace(/\s+/g, '-')}`}
                      className="px-2 py-1 bg-white border border-gray-300 rounded text-xs text-[#337ab7] hover:text-[#23527c] hover:border-[#337ab7]"
                    >
                      {relatedTopic}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}