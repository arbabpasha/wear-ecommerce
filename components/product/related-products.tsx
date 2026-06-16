'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from './product-card'
import { PRODUCTS } from '@/lib/products'
import type { Product } from '@/types'

interface RelatedProductsProps {
  currentProduct: Product
}

export function RelatedProducts({ currentProduct }: RelatedProductsProps) {
  // Get products from same category, excluding current product
  const relatedProducts = PRODUCTS
    .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, 4)

  if (relatedProducts.length === 0) return null

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="text-primary font-medium tracking-wider uppercase text-sm">
              You May Also Like
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold mt-2">
              Related Products
            </h2>
          </div>
          <Link
            href={`/products?category=${currentProduct.category}`}
            className="hidden sm:inline-flex items-center text-primary font-medium hover:gap-3 transition-all group"
          >
            View All
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {relatedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
