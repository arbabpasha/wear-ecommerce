'use client'

import { motion } from 'framer-motion'
import { Grid3X3, List, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useRouter, useSearchParams } from 'next/navigation'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ProductFilters } from './product-filters'

interface ProductsHeaderProps {
  params: {
    category?: string
    subcategory?: string
    filter?: string
    sort?: string
  }
}

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'name', label: 'Name A-Z' },
]

const filterLabels: Record<string, string> = {
  new: 'New Arrivals',
  bestseller: 'Best Sellers',
  sale: 'On Sale',
}

export function ProductsHeader({ params }: ProductsHeaderProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const getTitle = () => {
    if (params.filter && filterLabels[params.filter]) {
      return filterLabels[params.filter]
    }
    if (params.category) {
      return `${params.category.charAt(0).toUpperCase()}${params.category.slice(1)}${params.subcategory ? ` - ${params.subcategory}` : ''}`
    }
    return 'All Products'
  }

  const handleSortChange = (value: string) => {
    const current = new URLSearchParams(searchParams.toString())
    current.set('sort', value)
    router.push(`/products?${current.toString()}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold">
            {getTitle()}
          </h1>
          <p className="text-muted-foreground mt-1">
            Discover our curated collection
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filters */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm overflow-y-auto">
              <div className="pt-6">
                <ProductFilters params={params} />
              </div>
            </SheetContent>
          </Sheet>

          {/* Sort */}
          <Select defaultValue={params.sort || 'newest'} onValueChange={handleSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* View Toggle - Desktop only */}
          <div className="hidden sm:flex items-center border border-border rounded-md">
            <Button variant="ghost" size="icon" className="rounded-r-none">
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-l-none">
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
