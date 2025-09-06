'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getAuthorById, getQuotesByAuthor } from '@/lib/data/utils';
import { Calendar, BookOpen, Quote, ArrowLeft, CheckCircle, User } from 'lucide-react';

export default function AuthorProfilePage() {
  const params = useParams();
  const authorId = params.id as string;
  
  const author = getAuthorById(authorId);
  const quotes = getQuotesByAuthor(authorId);

  if (!author) {
    return (
      <div className="bg-white min-h-screen">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center py-12 bg-[#f5f5f5] border border-gray-300 rounded">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Author Not Found</h1>
            <p className="text-gray-600 mb-8">The author you're looking for doesn't exist.</p>
            <Link href="/authors" className="text-[#337ab7] hover:text-[#23527c]">
              View all authors →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Breadcrumb */}
        <div className="mb-4">
          <Link 
            href="/authors"
            className="text-[#337ab7] hover:text-[#23527c] text-sm"
          >
            ← Back to Authors
          </Link>
        </div>

        {/* Author Header */}
        <div className="bg-[#f5f5f5] border border-gray-300 rounded p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <img 
              src={author.photo} 
              alt={author.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />
            
            <div className="flex-1">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    {author.name}
                    {author.verified && (
                      <CheckCircle className="w-6 h-6 text-blue-500" />
                    )}
                  </h1>
                  <p className="text-gray-600 mt-1">
                    {author.profession} {author.nationality && `• ${author.nationality}`}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">
                {author.biography}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4 text-[#337ab7]" />
                  <span>
                    Born: {author.birthDate} 
                    {author.deathDate && ` • Died: ${author.deathDate}`}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Quote className="w-4 h-4 text-[#337ab7]" />
                  <span>{author.quoteCount} quotes available</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notable Works */}
        {author.notableWorks.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-3 pb-2 border-b border-gray-300 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#337ab7]" />
              Notable Works
            </h2>
            <div className="flex flex-wrap gap-2">
              {author.notableWorks.map((work, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-sm text-gray-700"
                >
                  {work}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Quotes Section */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-300 flex items-center gap-2">
            <Quote className="w-5 h-5 text-[#337ab7]" />
            Quotes by {author.name} ({quotes.length})
          </h2>
          
          {quotes.length > 0 ? (
            <div className="space-y-4">
              {quotes.map(quote => (
                <div key={quote.id} className="bg-[#f5f5f5] border border-gray-300 rounded p-4 hover:bg-gray-50">
                  <blockquote className="text-gray-700 mb-3">
                    "{quote.text}"
                  </blockquote>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      {quote.source && (
                        <span className="text-gray-500">- {quote.source}</span>
                      )}
                      {quote.category && (
                        <Link 
                          href={`/categories/${quote.category}`}
                          className="text-[#337ab7] hover:text-[#23527c] ml-3 text-xs"
                        >
                          #{quote.category}
                        </Link>
                      )}
                    </div>
                    <div className="flex gap-3 text-xs text-gray-500">
                      <button className="hover:text-[#337ab7]">
                        ♥ {quote.likes}
                      </button>
                      <button className="hover:text-[#337ab7]">
                        ↗ Share
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-[#f5f5f5] border border-gray-300 rounded">
              <p className="text-gray-500">No quotes available for this author yet.</p>
            </div>
          )}
        </div>

        {/* Related Authors */}
        <div className="mt-12 pt-6 border-t border-gray-300">
          <h3 className="font-bold text-gray-700 mb-3">More Authors</h3>
          <div className="flex flex-wrap gap-2">
            <Link href="/authors/einstein" className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100">
              Albert Einstein
            </Link>
            <Link href="/authors/twain" className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100">
              Mark Twain
            </Link>
            <Link href="/authors/maya" className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100">
              Maya Angelou
            </Link>
            <Link href="/authors/gandhi" className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100">
              Mahatma Gandhi
            </Link>
            <Link href="/authors" className="px-3 py-1 bg-white border border-[#337ab7] rounded text-[#337ab7] hover:bg-[#337ab7] hover:text-white text-sm">
              View All →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}