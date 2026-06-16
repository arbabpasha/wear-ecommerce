'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'
import { CATEGORIES, PRODUCTS, formatPrice } from '@/lib/products'

interface ProductFiltersProps {
  params: {
    category?: string
    subcategory?: string
    minPrice?: string
    maxPrice?: string
    sizes?: string
    colors?: string
  }
}

const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', 'One Size']
const allColors = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#1A365D' },
  { name: 'Grey', hex: '#9E9E9E' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Beige', hex: '#F5F5DC' },
  { name: 'Burgundy', hex: '#722F37' },
  { name: 'Green', hex: '#228B22' },
]

interface FilterSectionProps {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}

function FilterSection({ title, defaultOpen = true, children }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-border pb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2 text-left font-medium"
      >
        {title}
        <ChevronDown className={cn(
          "h-4 w-4 transition-transform",
          isOpen && "rotate-180"
        )} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-2">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ProductFilters({ params }: ProductFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [priceRange, setPriceRange] = useState([
    params.minPrice ? parseInt(params.minPrice) : 0,
    params.maxPrice ? parseInt(params.maxPrice) : 100000
  ])

  const selectedSizes = params.sizes?.split(',') || []
  const selectedColors = params.colors?.split(',') || []

  const updateFilter = (key: string, value: string | null) => {
    const current = new URLSearchParams(searchParams.toString())
    if (value) {
      current.set(key, value)
    } else {
      current.delete(key)
    }
    router.push(`/products?${current.toString()}`)
  }

  const toggleArrayFilter = (key: string, value: string, currentValues: string[]) => {
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value]
    
    updateFilter(key, newValues.length > 0 ? newValues.join(',') : null)
  }

  const clearAllFilters = () => {
    router.push('/products')
  }

  const hasActiveFilters = params.category || params.minPrice || params.maxPrice || 
    params.sizes || params.colors

  // Get unique subcategories based on selected category
  const subcategories = params.category 
    ? [...new Set(PRODUCTS.filter(p => p.category === params.category).map(p => p.subcategory).filter(Boolean))]
    : []

  return (
    <div className="space-y-4">
      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="pb-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Active Filters</span>
            <button 
              onClick={clearAllFilters}
              className="text-xs text-primary hover:underline"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {params.category && (
              <span className="inline-flex items-center gap-1 px-2 py-1 bg-secondary text-sm rounded-full">
                {params.category}
                <button onClick={() => updateFilter('category', null)}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {selectedSizes.map(size => (
              <span key={size} className="inline-flex items-center gap-1 px-2 py-1 bg-secondary text-sm rounded-full">
                {size}
                <button onClick={() => toggleArrayFilter('sizes', size, selectedSizes)}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Categories */}
      <FilterSection title="Category">
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              onClick={() => updateFilter('category', 
                params.category === category.slug ? null : category.slug
              )}
              className={cn(
                "block w-full text-left py-1.5 text-sm transition-colors",
                params.category === category.slug 
                  ? "text-primary font-medium" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Subcategories - Show if category selected */}
      {subcategories.length > 0 && (
        <FilterSection title="Subcategory">
          <div className="space-y-2">
            {subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => updateFilter('subcategory', 
                  params.subcategory === sub ? null : sub!
                )}
                className={cn(
                  "block w-full text-left py-1.5 text-sm capitalize transition-colors",
                  params.subcategory === sub 
                    ? "text-primary font-medium" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {sub}
              </button>
            ))}
          </div>
        </FilterSection>
      )}

      {/* Price Range */}
      <FilterSection title="Price">
        <div className="px-2">
          <Slider
            value={priceRange}
            min={0}
            max={100000}
            step={1000}
            onValueChange={setPriceRange}
            onValueCommit={(value) => {
              updateFilter('minPrice', value[0] > 0 ? value[0].toString() : null)
              updateFilter('maxPrice', value[1] < 100000 ? value[1].toString() : null)
            }}
            className="mt-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground mt-3">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </div>
      </FilterSection>

      {/* Sizes */}
      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {allSizes.slice(0, 8).map((size) => (
            <button
              key={size}
              onClick={() => toggleArrayFilter('sizes', size, selectedSizes)}
              className={cn(
                "px-3 py-1.5 text-sm border rounded-md transition-colors",
                selectedSizes.includes(size)
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-foreground"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Colors */}
      <FilterSection title="Color">
        <div className="flex flex-wrap gap-3">
          {allColors.map((color) => (
            <button
              key={color.name}
              onClick={() => toggleArrayFilter('colors', color.name, selectedColors)}
              className={cn(
                "w-8 h-8 rounded-full border-2 transition-all",
                selectedColors.includes(color.name)
                  ? "border-primary scale-110"
                  : "border-border hover:scale-105"
              )}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            >
              <span className="sr-only">{color.name}</span>
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Apply Filters Button - Mobile */}
      <div className="lg:hidden pt-4">
        <Button className="w-full">Apply Filters</Button>
      </div>
    </div>
  )
}
