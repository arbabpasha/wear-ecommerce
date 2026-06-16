'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/hooks/use-cart'
import { useWishlist } from '@/hooks/use-wishlist'
import { formatPrice } from '@/lib/products'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'
import { useState } from 'react'
import { toast } from 'sonner'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const cart = useCart()
  const wishlist = useWishlist()
  const isInWishlist = wishlist.isInWishlist(product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Add with default size and color
    const defaultSize = product.sizes[0] || 'One Size'
    const defaultColor = product.colors[0]?.name || 'Default'
    
    cart.addItem(product, 1, defaultSize, defaultColor)
    cart.openCart()
    toast.success(`${product.name} added to cart`)
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    wishlist.toggleItem(product)
    toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const discountPercentage = product.compareAtPrice 
    ? Math.round((1 - product.priceInCents / product.compareAtPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link 
        href={`/products/${product.slug}`}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-secondary mb-4">
          {/* Primary Image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={cn(
              "object-cover transition-all duration-500",
              isHovered && product.images[1] ? "opacity-0" : "opacity-100"
            )}
          />
          
          {/* Secondary Image (on hover) */}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              className={cn(
                "object-cover transition-all duration-500 absolute inset-0",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNewArrival && (
              <span className="px-2.5 py-1 bg-primary text-primary-foreground text-xs font-medium rounded">
                NEW
              </span>
            )}
            {product.isOnSale && discountPercentage > 0 && (
              <span className="px-2.5 py-1 bg-destructive text-destructive-foreground text-xs font-medium rounded">
                -{discountPercentage}%
              </span>
            )}
            {product.isBestSeller && !product.isNewArrival && (
              <span className="px-2.5 py-1 bg-foreground text-background text-xs font-medium rounded">
                BESTSELLER
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div className={cn(
            "absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300",
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          )}>
            <Button
              variant="secondary"
              size="icon"
              className="h-9 w-9 rounded-full shadow-md"
              onClick={handleToggleWishlist}
            >
              <Heart className={cn(
                "h-4 w-4 transition-colors",
                isInWishlist && "fill-primary text-primary"
              )} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-9 w-9 rounded-full shadow-md"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" />
            </Button>
          </div>

          {/* Quick View Button */}
          <div className={cn(
            "absolute bottom-3 left-3 right-3 transition-all duration-300",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <Button 
              variant="secondary" 
              className="w-full backdrop-blur-sm"
              onClick={(e) => {
                e.preventDefault()
                // Quick view would open a modal - for now go to product page
              }}
            >
              <Eye className="mr-2 h-4 w-4" />
              Quick View
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div>
          {/* Category */}
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {product.category}
          </p>
          
          {/* Name */}
          <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          {/* Rating */}
          {product.reviewCount > 0 && (
            <div className="flex items-center gap-1 mt-1">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
            </div>
          )}
          
          {/* Price */}
          <div className="flex items-center gap-2 mt-2">
            <span className="font-medium">{formatPrice(product.priceInCents)}</span>
            {product.compareAtPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Colors */}
          {product.colors.length > 1 && (
            <div className="flex items-center gap-1.5 mt-3">
              {product.colors.slice(0, 4).map((color) => (
                <div
                  key={color.name}
                  className="w-4 h-4 rounded-full border border-border"
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              {product.colors.length > 4 && (
                <span className="text-xs text-muted-foreground">
                  +{product.colors.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
