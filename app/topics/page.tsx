'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { getAllCategories, getQuotesByCategory } from '@/lib/data/utils';
import { Search } from 'lucide-react';

export default function TopicsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const allTopics = [
    // A-C
    'Alone', 'Amazing', 'Anger', 'Anniversary', 'Architecture', 'Art', 'Attitude',
    'Beauty', 'Best', 'Birthday', 'Business',
    'Car', 'Change', 'Christmas', 'Communication', 'Computers', 'Cool', 'Courage',
    
    // D-F
    'Dad', 'Dating', 'Death', 'Design', 'Diet', 'Dreams',
    'Easter', 'Education', 'Environmental', 'Equality', 'Experience',
    'Failure', 'Faith', 'Family', 'Famous', 'Fear', 'Finance', 'Fitness', 'Food', 
    'Forgiveness', 'Freedom', 'Friendship', 'Funny', 'Future',
    
    // G-L
    'Gardening', 'God', 'Good', 'Government', 'Graduation', 'Great', 'Gym',
    'Happiness', 'Health', 'History', 'Home', 'Hope', 'Humor',
    'Imagination', 'Independence', 'Inspirational', 'Intelligence',
    'Jealousy', 'Knowledge',
    'Leadership', 'Learning', 'Legal', 'Life', 'Love',
    
    // M-P
    'Marriage', 'Medical', 'Memorial Day', 'Men', 'Mom', 'Money', 'Morning', 
    'Motivational', 'Movies', 'Moving On', 'Music',
    'Nature', 'New Year',
    'Parenting', 'Patience', 'Patriotism', 'Peace', 'Pet', 'Philosophy', 'Politics', 
    'Positive', 'Power',
    
    // Q-S
    'Relationship', 'Religion', 'Respect', 'Romantic',
    'Sad', 'Science', 'Smile', 'Society', 'Space', 'Sports', 'Strength', 
    'Success', 'Sympathy',
    
    // T-Z
    'Teacher', 'Technology', 'Teen', 'Thankful', 'Thanksgiving', 'Time', 
    'Travel', 'Trust', 'Truth',
    'Valentines', 'Veterans Day',
    'War', 'Wedding', 'Wisdom', 'Women', 'Work',
    'Youth'
  ];

  const filteredTopics = searchQuery
    ? allTopics.filter(topic => 
        topic.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allTopics;

  const groupedTopics = filteredTopics.reduce((acc, topic) => {
    const firstLetter = topic[0].toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(topic);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Quote Topics</h1>
          <p className="text-sm text-gray-600">
            Browse quotes by topics and subjects
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Alphabet Navigation */}
        <div className="mb-6 pb-3 border-b border-gray-300">
          <div className="flex flex-wrap gap-2">
            {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(letter => (
              <button
                key={letter}
                onClick={() => {
                  const element = document.getElementById(`section-${letter}`);
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-2 py-1 text-[#337ab7] hover:text-[#23527c] font-bold text-sm"
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Topics List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.keys(groupedTopics)
            .sort()
            .map(letter => (
              <div key={letter} id={`section-${letter}`} className="mb-4">
                <h3 className="font-bold text-lg text-gray-800 mb-2 pb-1 border-b border-gray-200">
                  {letter}
                </h3>
                <div className="space-y-1">
                  {groupedTopics[letter].map(topic => (
                    <Link
                      key={topic}
                      href={`/topics/${topic.toLowerCase().replace(/\s+/g, '-')}`}
                      className="block text-[#337ab7] hover:text-[#23527c] text-sm py-0.5 hover:underline"
                    >
                      {topic} Quotes
                    </Link>
                  ))}
                </div>
              </div>
            ))}
        </div>

        {filteredTopics.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No topics found matching "{searchQuery}"</p>
          </div>
        )}
        
        {/* Popular Topics Section */}
        <div className="mt-12 pt-6 border-t border-gray-300">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Most Popular Topics</h2>
          <div className="flex flex-wrap gap-2">
            {['Motivational', 'Inspirational', 'Life', 'Love', 'Success', 'Happiness', 
              'Wisdom', 'Positive', 'Friendship', 'Family'].map(topic => (
              <Link
                key={topic}
                href={`/topics/${topic.toLowerCase()}`}
                className="px-3 py-1 bg-[#f5f5f5] border border-gray-300 rounded text-[#337ab7] hover:text-[#23527c] text-sm hover:bg-gray-100"
              >
                {topic}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}