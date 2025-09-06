'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { authors } from '@/lib/data/authors';
import { Calendar, Gift, Search, Clock } from 'lucide-react';

export default function BirthdaysPage() {
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth());
  const [searchQuery, setSearchQuery] = useState('');

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Process authors with valid birth dates
  const authorsWithBirthdays = authors.map(author => {
    if (author.birthDate.includes('BC')) {
      return { ...author, birthMonth: null, birthDay: null, displayDate: author.birthDate };
    }
    
    const birthDate = new Date(author.birthDate);
    if (!isNaN(birthDate.getTime())) {
      return {
        ...author,
        birthMonth: birthDate.getMonth(),
        birthDay: birthDate.getDate(),
        displayDate: birthDate.toLocaleDateString('en-US', { 
          month: 'long', 
          day: 'numeric',
          year: 'numeric'
        })
      };
    }
    return { ...author, birthMonth: null, birthDay: null, displayDate: author.birthDate };
  });

  // Filter by search query
  const filteredAuthors = searchQuery
    ? authorsWithBirthdays.filter(author =>
        author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        author.profession.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : authorsWithBirthdays;

  // Group by month
  const authorsByMonth = filteredAuthors.reduce((acc, author) => {
    if (author.birthMonth !== null) {
      if (!acc[author.birthMonth]) acc[author.birthMonth] = [];
      acc[author.birthMonth].push(author);
    }
    return acc;
  }, {} as Record<number, typeof authorsWithBirthdays>);

  // Sort authors within each month by day
  Object.values(authorsByMonth).forEach(monthAuthors => {
    monthAuthors.sort((a, b) => (a.birthDay || 0) - (b.birthDay || 0));
  });

  // Get today's birthdays
  const today = new Date();
  const todayAuthors = authorsWithBirthdays.filter(author => 
    author.birthMonth === today.getMonth() && 
    author.birthDay === today.getDate()
  );

  // Get this week's upcoming birthdays
  const weekFromNow = new Date();
  weekFromNow.setDate(weekFromNow.getDate() + 7);
  
  const upcomingBirthdays = authorsWithBirthdays.filter(author => {
    if (author.birthMonth === null || author.birthDay === null) return false;
    
    const thisYear = new Date().getFullYear();
    const birthday = new Date(thisYear, author.birthMonth, author.birthDay);
    
    // If birthday already passed this year, check next year
    if (birthday < today) {
      birthday.setFullYear(thisYear + 1);
    }
    
    return birthday >= today && birthday <= weekFromNow;
  }).sort((a, b) => {
    const thisYear = new Date().getFullYear();
    const aDate = new Date(thisYear, a.birthMonth!, a.birthDay!);
    const bDate = new Date(thisYear, b.birthMonth!, b.birthDay!);
    if (aDate < today) aDate.setFullYear(thisYear + 1);
    if (bDate < today) bDate.setFullYear(thisYear + 1);
    return aDate.getTime() - bDate.getTime();
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-6">
        
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
            <Gift className="w-7 h-7 text-[#337ab7]" />
            Author Birthdays
          </h1>
          <p className="text-sm text-gray-600">
            Celebrate the birthdays of history's most inspiring voices
          </p>
        </div>

        {/* Today's Birthdays */}
        {todayAuthors.length > 0 && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6 mb-6">
            <h2 className="text-lg font-bold text-purple-800 mb-4 flex items-center gap-2">
              🎉 Today's Birthday{todayAuthors.length > 1 ? 's' : ''}!
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {todayAuthors.map(author => (
                <Link
                  key={author.id}
                  href={`/authors/${author.id}`}
                  className="bg-white border border-purple-200 rounded p-4 hover:bg-purple-50 transition block"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={author.photo} 
                      alt={author.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-purple-800">🎂 {author.name}</h3>
                      <p className="text-sm text-gray-600">{author.profession}</p>
                      <p className="text-sm text-purple-600">{author.displayDate}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Birthdays */}
        {upcomingBirthdays.length > 0 && (
          <div className="bg-[#f5f5f5] border border-gray-300 rounded-lg p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#337ab7]" />
              Upcoming This Week
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {upcomingBirthdays.map(author => (
                <Link
                  key={author.id}
                  href={`/authors/${author.id}`}
                  className="bg-white border border-gray-200 rounded p-3 hover:bg-gray-50 transition block"
                >
                  <div className="flex items-center gap-3">
                    <img 
                      src={author.photo} 
                      alt={author.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-[#337ab7]">{author.name}</h4>
                      <p className="text-xs text-gray-500">{author.profession}</p>
                      <p className="text-xs text-gray-600">{months[author.birthMonth!]} {author.birthDay}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Search and Filter */}
        <div className="bg-[#f5f5f5] border border-gray-300 rounded p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search authors..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#337ab7] text-sm bg-white"
            >
              {months.map((month, index) => (
                <option key={index} value={index}>{month}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Monthly View */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#337ab7]" />
            {months[selectedMonth]} Birthdays
          </h2>

          {authorsByMonth[selectedMonth] ? (
            <div className="space-y-4">
              {authorsByMonth[selectedMonth].map(author => (
                <div key={author.id} className="flex items-center gap-4 p-4 bg-[#f5f5f5] border border-gray-200 rounded hover:bg-gray-50 transition">
                  <div className="text-center min-w-[60px]">
                    <div className="text-2xl font-bold text-[#337ab7]">{author.birthDay}</div>
                    <div className="text-xs text-gray-500">{months[selectedMonth]}</div>
                  </div>
                  <img 
                    src={author.photo} 
                    alt={author.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <Link 
                      href={`/authors/${author.id}`}
                      className="font-semibold text-[#337ab7] hover:text-[#23527c] text-lg"
                    >
                      {author.name}
                      {author.verified && (
                        <span className="text-blue-500 ml-1 text-sm">✓</span>
                      )}
                    </Link>
                    <div className="text-gray-600 text-sm">{author.profession}</div>
                    <div className="text-gray-500 text-sm">{author.displayDate}</div>
                    <div className="text-gray-500 text-xs mt-1">{author.quoteCount} quotes</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl">🎂</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No birthdays found for {months[selectedMonth]}
              {searchQuery && ` matching "${searchQuery}"`}
            </div>
          )}
        </div>

        {/* Month Navigation */}
        <div className="mt-8 flex justify-center">
          <div className="flex flex-wrap gap-2">
            {months.map((month, index) => (
              <button
                key={index}
                onClick={() => setSelectedMonth(index)}
                className={`px-3 py-1 rounded text-sm ${
                  selectedMonth === index
                    ? 'bg-[#337ab7] text-white'
                    : 'bg-[#f5f5f5] text-gray-600 hover:bg-gray-100'
                } transition`}
              >
                {month}
                {authorsByMonth[index] && (
                  <span className="ml-1 text-xs">({authorsByMonth[index].length})</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}