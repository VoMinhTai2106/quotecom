import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f5] border-t border-gray-300 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
          
          <div>
            <h4 className="font-bold text-gray-700 mb-3">Quote Collections</h4>
            <ul className="space-y-1">
              <li><Link href="/quotes/motivational" className="text-[#337ab7] hover:text-[#23527c]">Motivational Quotes</Link></li>
              <li><Link href="/quotes/inspirational" className="text-[#337ab7] hover:text-[#23527c]">Inspirational Quotes</Link></li>
              <li><Link href="/quotes/life" className="text-[#337ab7] hover:text-[#23527c]">Life Quotes</Link></li>
              <li><Link href="/quotes/love" className="text-[#337ab7] hover:text-[#23527c]">Love Quotes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-700 mb-3">Authors</h4>
            <ul className="space-y-1">
              <li><Link href="/authors" className="text-[#337ab7] hover:text-[#23527c]">All Authors</Link></li>
              <li><Link href="/authors/top" className="text-[#337ab7] hover:text-[#23527c]">Top 100 Authors</Link></li>
              <li><Link href="/professions" className="text-[#337ab7] hover:text-[#23527c]">Authors by Profession</Link></li>
              <li><Link href="/birthdays" className="text-[#337ab7] hover:text-[#23527c]">Author Birthdays</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-700 mb-3">Topics</h4>
            <ul className="space-y-1">
              <li><Link href="/topics" className="text-[#337ab7] hover:text-[#23527c]">All Topics</Link></li>
              <li><Link href="/topics/popular" className="text-[#337ab7] hover:text-[#23527c]">Popular Topics</Link></li>
              <li><Link href="/quote-of-the-day" className="text-[#337ab7] hover:text-[#23527c]">Quote of the Day</Link></li>
              <li><Link href="/picture-quotes" className="text-[#337ab7] hover:text-[#23527c]">Picture Quotes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-700 mb-3">About</h4>
            <ul className="space-y-1">
              <li><Link href="/about" className="text-[#337ab7] hover:text-[#23527c]">About Us</Link></li>
              <li><Link href="/contact" className="text-[#337ab7] hover:text-[#23527c]">Contact</Link></li>
              <li><Link href="/privacy" className="text-[#337ab7] hover:text-[#23527c]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-[#337ab7] hover:text-[#23527c]">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-6 pt-6 text-center text-xs text-gray-600">
          <p>&copy; 2024 Quotecom. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}