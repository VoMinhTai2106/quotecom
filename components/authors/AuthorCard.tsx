import React from 'react';
import Link from 'next/link';
import { Author } from '@/lib/types';
import { BookOpen, Quote } from 'lucide-react';

interface AuthorCardProps {
  author: Author;
}

export default function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Link 
      href={`/authors/${author.id}`}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all hover:-translate-y-1"
    >
      <div className="flex items-start gap-4">
        <img 
          src={author.photo} 
          alt={author.name}
          className="w-20 h-20 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-lg text-gray-900">{author.name}</h3>
            {author.verified && (
              <span className="text-blue-500 text-sm">✓</span>
            )}
          </div>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {author.biography}
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Quote className="w-4 h-4" />
              {author.quoteCount} quotes
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              {author.notableWorks.length} works
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}