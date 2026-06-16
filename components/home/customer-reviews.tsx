'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Button } from '@/components/ui/button'

const reviews = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'New York, NY',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&q=80',
    rating: 5,
    title: 'Exceptional Quality',
    content: 'The cashmere sweater I ordered exceeded all my expectations. The quality is unmatched, and the fit is perfect. I have received so many compliments!',
    product: 'Cashmere Crew Sweater',
    verified: true,
  },
  {
    id: 2,
    name: 'James Chen',
    location: 'San Francisco, CA',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&q=80',
    rating: 5,
    title: 'Perfect Business Attire',
    content: 'The wool blazer is now my go-to for important meetings. The Italian craftsmanship is evident in every detail. Worth every penny.',
    product: 'Premium Wool Blazer',
    verified: true,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    location: 'Miami, FL',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&q=80',
    rating: 5,
    title: 'My New Favorite Dress',
    content: 'The silk wrap dress is absolutely stunning. The way it drapes is beautiful, and I love how versatile it is. Perfect for date nights and special occasions.',
    product: 'Silk Wrap Dress',
    verified: true,
  },
  {
    id: 4,
    name: 'Michael Thompson',
    location: 'Chicago, IL',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&q=80',
    rating: 5,
    title: 'Best Leather Jacket Ever',
    content: 'The leather bomber jacket is incredibly soft yet durable. The attention to detail is remarkable. I can tell this will last for years.',
    product: 'Leather Bomber Jacket',
    verified: true,
  },
]

export function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied customers who have made Veltrix their go-to for premium fashion
          </p>
        </motion.div>

        {/* Reviews Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-card border border-border rounded-2xl p-8 md:p-12"
            >
              {/* Quote Icon */}
              <Quote className="h-12 w-12 text-primary/20 mb-6" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < reviews[currentIndex].rating
                        ? 'fill-primary text-primary'
                        : 'text-muted'
                    }`}
                  />
                ))}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-4">
                {reviews[currentIndex].title}
              </h3>

              {/* Content */}
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                &quot;{reviews[currentIndex].content}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                  <Image
                    src={reviews[currentIndex].avatar}
                    alt={reviews[currentIndex].name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{reviews[currentIndex].name}</span>
                    {reviews[currentIndex].verified && (
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {reviews[currentIndex].location} • {reviews[currentIndex].product}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevReview}
              className="rounded-full"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-muted hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextReview}
              className="rounded-full"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
