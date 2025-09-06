import { notFound } from 'next/navigation'
import { getQuoteWithAuthor, getPopularQuotes, getQuotesByAuthor } from '@/lib/data/utils'
import QuoteDisplay from '@/components/quote/QuoteDisplay'

export default async function QuotePage({ params }: { params: Promise<{ id: string }> }) {
  // Get the actual quote data
  const { id } = await params
  const quote = getQuoteWithAuthor(id)
  
  // If quote not found, show 404
  if (!quote) {
    notFound()
  }

  // Get related quotes from same author
  const relatedQuotes = quote.author ? getQuotesByAuthor(quote.authorId).filter(q => q.id !== quote.id).slice(0, 3) : []
  // Get other popular quotes for exploration
  const exploreQuotes = getPopularQuotes(6).filter(q => q.id !== quote.id)

  return (
    <QuoteDisplay 
      quote={quote} 
      relatedQuotes={relatedQuotes} 
      exploreQuotes={exploreQuotes}
    />
  )
}