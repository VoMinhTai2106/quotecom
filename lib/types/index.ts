export interface Author {
  id: string;
  name: string;
  photo: string;
  biography: string;
  birthDate: string;
  deathDate?: string;
  notableWorks: string[];
  quoteCount: number;
  verified: boolean;
  profession: string;
  nationality?: string;
}

export interface Quote {
  id: string;
  text: string;
  authorId: string;
  author?: Author;
  source?: string;
  category: QuoteCategory;
  tags: string[];
  likes: number;
  shares: number;
  createdAt: Date;
  context?: string;
}

export type QuoteCategory = 
  | 'inspirational'
  | 'wisdom'
  | 'life'
  | 'love'
  | 'success'
  | 'motivation'
  | 'happiness'
  | 'friendship'
  | 'leadership'
  | 'philosophy'
  | 'courage';

export interface SearchResult {
  quotes: Quote[];
  authors: Author[];
  totalResults: number;
}