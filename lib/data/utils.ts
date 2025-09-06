import { quotes } from './quotes';
import { authors } from './authors';
import { Quote, Author, QuoteCategory } from '@/lib/types';

export function getQuoteWithAuthor(quoteId: string): Quote | null {
  const quote = quotes.find(q => q.id === quoteId);
  if (!quote) return null;
  
  const author = authors.find(a => a.id === quote.authorId);
  return { ...quote, author };
}

export function getQuotesByAuthor(authorId: string): Quote[] {
  return quotes.filter(q => q.authorId === authorId);
}

export function getQuotesByCategory(category: QuoteCategory): Quote[] {
  return quotes.filter(q => q.category === category);
}

export function getPopularQuotes(limit: number = 10): Quote[] {
  return [...quotes]
    .sort((a, b) => (b.likes + b.shares) - (a.likes + a.shares))
    .slice(0, limit)
    .map(quote => ({
      ...quote,
      author: authors.find(a => a.id === quote.authorId)
    }));
}

export function getFeaturedQuote(): Quote {
  const today = new Date().getDate();
  const index = today % quotes.length;
  const quote = quotes[index];
  return {
    ...quote,
    author: authors.find(a => a.id === quote.authorId)
  };
}

export function getRandomQuote(): Quote {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[randomIndex];
  return {
    ...quote,
    author: authors.find(a => a.id === quote.authorId)
  };
}

export function getPopularAuthors(limit: number = 8): Author[] {
  return authors
    .sort((a, b) => b.quoteCount - a.quoteCount)
    .slice(0, limit);
}

export function searchQuotes(query: string): Quote[] {
  const searchTerm = query.toLowerCase();
  return quotes.filter(quote => 
    quote.text.toLowerCase().includes(searchTerm) ||
    quote.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  ).map(quote => ({
    ...quote,
    author: authors.find(a => a.id === quote.authorId)
  }));
}

export function searchAuthors(query: string): Author[] {
  const searchTerm = query.toLowerCase();
  return authors.filter(author =>
    author.name.toLowerCase().includes(searchTerm) ||
    author.biography.toLowerCase().includes(searchTerm)
  );
}

export function getAuthorById(authorId: string): Author | undefined {
  return authors.find(a => a.id === authorId);
}

export function getAllCategories(): QuoteCategory[] {
  return ['inspirational', 'wisdom', 'life', 'love', 'success', 'motivation', 'happiness', 'friendship', 'leadership', 'philosophy', 'courage'];
}