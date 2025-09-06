'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Share2, Facebook, Twitter, Instagram, Download, Upload, ChevronLeft, ChevronRight, Heart, Copy, Check } from 'lucide-react'
import { Quote } from '@/lib/types'

const backgroundImages = [
  '/bg/bg1.jpg',
  '/bg/bg2.jpg',
  '/bg/bg3.jpg',
  '/bg/bg4.jpg',
  '/bg/bg5.jpg'
]

interface QuoteDisplayProps {
  quote: Quote
  relatedQuotes: Quote[]
  exploreQuotes: Quote[]
}

export default function QuoteDisplay({ quote, relatedQuotes, exploreQuotes }: QuoteDisplayProps) {
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isLiked, setIsLiked] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const currentBackground = uploadedImage || backgroundImages[currentBgIndex]
  
  useEffect(() => {
    console.log('Current background index:', currentBgIndex)
    console.log('Current background image:', currentBackground)
    console.log('Available backgrounds:', backgroundImages)
  }, [currentBgIndex, currentBackground])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleNextBackground = () => {
    setUploadedImage(null)
    setCurrentBgIndex((prev) => {
      const newIndex = (prev + 1) % backgroundImages.length
      console.log('Next background:', prev, '->', newIndex, backgroundImages[newIndex])
      return newIndex
    })
  }

  const handlePrevBackground = () => {
    setUploadedImage(null)
    setCurrentBgIndex((prev) => {
      const newIndex = (prev - 1 + backgroundImages.length) % backgroundImages.length
      console.log('Previous background:', prev, '->', newIndex, backgroundImages[newIndex])
      return newIndex
    })
  }

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(`"${quote.text}" - ${quote.author?.name}`)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const generateQuoteImage = async () => {
    const canvas = canvasRef.current
    if (!canvas) return null

    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    canvas.width = 1080
    canvas.height = 1080

    // Load and draw background image
    const img = new window.Image()
    img.crossOrigin = 'anonymous'
    
    return new Promise<string>((resolve) => {
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        
        // Add dark overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        
        // Add quote text
        ctx.fillStyle = 'white'
        ctx.font = 'bold 48px Arial'
        ctx.textAlign = 'center'
        
        // Word wrap for long quotes
        const words = quote.text.split(' ')
        const lines: string[] = []
        let currentLine = ''
        
        words.forEach(word => {
          const testLine = currentLine + word + ' '
          const metrics = ctx.measureText(testLine)
          if (metrics.width > 900 && currentLine) {
            lines.push(currentLine)
            currentLine = word + ' '
          } else {
            currentLine = testLine
          }
        })
        lines.push(currentLine)
        
        const lineHeight = 60
        const startY = (canvas.height - lines.length * lineHeight) / 2
        
        lines.forEach((line, index) => {
          ctx.fillText(line, canvas.width / 2, startY + index * lineHeight)
        })
        
        // Add author
        ctx.font = '36px Arial'
        ctx.fillText(`- ${quote.author?.name}`, canvas.width / 2, startY + lines.length * lineHeight + 60)
        
        resolve(canvas.toDataURL('image/png'))
      }
      
      img.src = currentBackground.startsWith('data:') ? currentBackground : currentBackground
    })
  }

  const handleDownload = async () => {
    const imageData = await generateQuoteImage()
    if (imageData) {
      const link = document.createElement('a')
      link.download = `quote-${quote.id}.png`
      link.href = imageData
      link.click()
    }
  }

  const handleShareToSocial = async (platform: string) => {
    const quoteText = encodeURIComponent(`"${quote.text}" - ${quote.author?.name}`)
    const url = encodeURIComponent(window.location.href)
    
    let shareUrl = ''
    
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quoteText}`
        break
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${quoteText}&url=${url}`
        break
      case 'instagram':
        // Instagram doesn't have a direct web share API, so we'll download the image
        await handleDownload()
        alert('Image downloaded! You can now share it on Instagram.')
        return
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hidden canvas for image generation */}
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Quote Display Section with Image Background */}
      <div className="relative h-[600px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${currentBackground})`,
            filter: 'brightness(0.7)'
          }}
        />
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-8">
          <div className="max-w-4xl text-center">
            <blockquote className="text-3xl md:text-5xl font-serif text-white mb-6 leading-relaxed">
              "{quote.text}"
            </blockquote>
            <cite className="text-xl md:text-2xl text-gray-200">
              — {quote.author?.name}
            </cite>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-4 mt-12">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-3 rounded-full ${isLiked ? 'bg-red-500 text-white' : 'bg-white/20 text-white'} backdrop-blur-sm hover:bg-white/30 transition`}
            >
              <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
            </button>
            
            <button
              onClick={handleCopyQuote}
              className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition"
            >
              {isCopied ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
            </button>
            
            <button
              onClick={handleDownload}
              className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition"
            >
              <Download className="w-6 h-6" />
            </button>
          </div>
        </div>
        
        {/* Image Controls */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition"
            title="Upload custom background"
          >
            <Upload className="w-5 h-5" />
          </button>
        </div>

        {/* Background Navigation */}
        {!uploadedImage && (
          <>
            <button
              onClick={handlePrevBackground}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition z-20 cursor-pointer"
              title="Previous background"
              style={{ pointerEvents: 'auto' }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={handleNextBackground}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition z-20 cursor-pointer"
              title="Next background"
              style={{ pointerEvents: 'auto' }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Background indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20" style={{ pointerEvents: 'auto' }}>
              {backgroundImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    console.log('Dot clicked:', index)
                    setCurrentBgIndex(index)
                  }}
                  className={`w-3 h-3 rounded-full transition cursor-pointer ${
                    index === currentBgIndex 
                      ? 'bg-white' 
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                  title={`Background ${index + 1}`}
                  style={{ pointerEvents: 'auto' }}
                />
              ))}
            </div>
          </>
        )}
      </div>
      
      {/* Social Sharing Section */}
      <div className="bg-white py-8 px-4 shadow-sm">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Share2 className="w-5 h-5" />
            Share this quote
          </h3>
          <div className="flex gap-4">
            <button
              onClick={() => handleShareToSocial('facebook')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Facebook className="w-5 h-5" />
              Facebook
            </button>
            
            <button
              onClick={() => handleShareToSocial('twitter')}
              className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              <Twitter className="w-5 h-5" />
              X (Twitter)
            </button>
            
            <button
              onClick={() => handleShareToSocial('instagram')}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition"
            >
              <Instagram className="w-5 h-5" />
              Instagram
            </button>
          </div>
        </div>
      </div>
      
      {/* Author and Related Topics Section */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* About the Author */}
          {quote.author && (
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-2xl font-bold mb-4">About {quote.author.name}</h2>
              <p className="text-gray-600 mb-6">{quote.author.biography}</p>
              
              {relatedQuotes.length > 0 && (
                <>
                  <h3 className="text-lg font-semibold mb-3">More quotes by {quote.author.name}</h3>
                  <div className="space-y-3">
                    {relatedQuotes.map((relatedQuote) => (
                      <Link
                        key={relatedQuote.id}
                        href={`/quote/${relatedQuote.id}`}
                        className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                      >
                        <p className="text-sm text-gray-700 italic">"{relatedQuote.text}"</p>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
          
          {/* Related Topics */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-2xl font-bold mb-4">Related Topics</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {quote.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/topics/${tag.toLowerCase().replace(/\s+/g, '-')}`}
                  className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition"
                >
                  {tag}
                </Link>
              ))}
            </div>
            
            <h3 className="text-lg font-semibold mb-3">Category</h3>
            <Link
              href={`/categories/${quote.category}`}
              className="inline-block px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition capitalize"
            >
              {quote.category}
            </Link>

            {/* Quote Stats */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <h3 className="text-lg font-semibold mb-3">Quote Stats</h3>
              <div className="flex gap-4 text-sm text-gray-600">
                <span>❤️ {quote.likes} likes</span>
                <span>📤 {quote.shares} shares</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Quotes to Explore Section */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Quotes to Explore</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {exploreQuotes.slice(0, 6).map((exploreQuote) => (
              <Link
                key={exploreQuote.id}
                href={`/quote/${exploreQuote.id}`}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <p className="text-gray-700 italic mb-3">"{exploreQuote.text.length > 120 ? exploreQuote.text.slice(0, 120) + '...' : exploreQuote.text}"</p>
                <p className="text-sm text-gray-500">— {exploreQuote.author?.name}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {exploreQuote.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 text-xs text-gray-400 mt-2">
                  <span>❤️ {exploreQuote.likes}</span>
                  <span>📤 {exploreQuote.shares}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}