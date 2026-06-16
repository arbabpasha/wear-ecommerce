'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ProductCard } from './product-card'
import { PRODUCTS } from '@/lib/products'
import type { Product } from '@/types'

interface ProductsGridProps {
  params: {
    category?: string
    subcategory?: string
    filter?: string
    sort?: string
    minPrice?: string
    maxPrice?: string
    sizes?: string
    colors?: string
    search?: string
  }
}

export function ProductsGrid({ params }: ProductsGridProps) {
  const filteredProducts = useMemo(() => {
    let products = [...PRODUCTS]

    // Category filter
    if (params.category) {
      products = products.filter(p => p.category === params.category)
    }

    // Subcategory filter
    if (params.subcategory) {
      products = products.filter(p => p.subcategory === params.subcategory)
    }

    // Special filters
    if (params.filter) {
      switch (params.filter) {
        case 'new':
          products = products.filter(p => p.isNewArrival)
          break
        case 'bestseller':
          products = products.filter(p => p.isBestSeller)
          break
        case 'sale':
          products = products.filter(p => p.isOnSale)
          break
      }
    }

    // Price filter
    if (params.minPrice) {
      const min = parseInt(params.minPrice)
      products = products.filter(p => p.priceInCents >= min)
    }
    if (params.maxPrice) {
      const max = parseInt(params.maxPrice)
      products = products.filter(p => p.priceInCents <= max)
    }

    // Size filter
    if (params.sizes) {
      const sizes = params.sizes.split(',')
      products = products.filter(p => 
        sizes.some(size => p.sizes.includes(size))
      )
    }

    // Color filter
    if (params.colors) {
      const colors = params.colors.split(',').map(c => c.toLowerCase())
      products = products.filter(p => 
        p.colors.some(color => colors.includes(color.name.toLowerCase()))
      )
    }

    // Search filter
    if (params.search) {
      const query = params.search.toLowerCase()
      products = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query))
      )
    }

    // Sorting
    const sortBy = params.sort || 'newest'
    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.priceInCents - b.priceInCents)
        break
      case 'price-desc':
        products.sort((a, b) => b.priceInCents - a.priceInCents)
        break
      case 'rating':
        products.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
        products.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'newest':
      default:
        products.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
    }

    return products
  }, [params])

  if (filteredProducts.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <div className="max-w-md mx-auto">
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your filters or search criteria to find what you&apos;re looking for.
          </p>
          <a href="/products" className="text-primary hover:underline">
            Clear all filters
          </a>
        </div>
      </motion.div>
    )
  }

  return (
    <div>
      {/* Results count */}
      <p className="text-sm text-muted-foreground mb-6">
        Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
      </p>

      {/* Products Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  )
}
