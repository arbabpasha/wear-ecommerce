'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function BrandStory() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"
              alt="Veltrix craftsmanship"
              fill
              className="object-cover"
            />
            {/* Floating card */}
            <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur-sm rounded-xl p-6">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-serif font-bold text-primary">15+</div>
                <div className="text-sm">
                  <div className="font-medium">Years of Excellence</div>
                  <div className="text-muted-foreground">Crafting premium fashion</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:pl-8"
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm">
              Our Story
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-2 mb-6 text-balance">
              Crafted with Passion, Worn with Pride
            </h2>
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                Founded on the belief that exceptional clothing should be accessible to all, 
                Veltrix Wear has been redefining modern fashion since our inception.
              </p>
              <p>
                Every piece in our collection is thoughtfully designed and meticulously crafted 
                using the finest materials from around the world. From Italian leather to 
                Mongolian cashmere, we source only the best for our customers.
              </p>
              <p>
                Our commitment to sustainability means we create timeless pieces that last, 
                reducing the impact of fast fashion on our planet while ensuring you look 
                and feel exceptional.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { value: '100%', label: 'Premium Materials' },
                { value: '50K+', label: 'Happy Customers' },
                { value: '4.9', label: 'Average Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <Button asChild className="group">
              <Link href="/about">
                Learn More About Us
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
