'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, BookOpen } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-white border-b border-gray-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-bold text-2xl text-[#337ab7]">Quotecom</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-[#337ab7] transition-colors">
              Home
            </Link>
            <Link href="/topics" className="text-gray-700 hover:text-[#337ab7] transition-colors">
              Topics
            </Link>
            <Link href="/authors" className="text-gray-700 hover:text-[#337ab7] transition-colors">
              Authors
            </Link>
            <Link href="/quote-of-the-day" className="text-gray-700 hover:text-[#337ab7] transition-colors">
              Quote of the Day
            </Link>
          </nav>

          <form onSubmit={handleSearch} className="hidden md:flex items-center">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search quotes or authors..."
                className="pl-10 pr-4 py-1.5 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] w-64 text-sm"
              />
              <Search className="absolute left-3 top-2 w-4 h-4 text-gray-400" />
            </div>
          </form>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search quotes or authors..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-600"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
            </form>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">
                Home
              </Link>
              <Link href="/quotes" className="text-gray-700 hover:text-purple-600 transition-colors">
                Browse Quotes
              </Link>
              <Link href="/authors" className="text-gray-700 hover:text-purple-600 transition-colors">
                Authors
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-purple-600 transition-colors">
                Categories
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}