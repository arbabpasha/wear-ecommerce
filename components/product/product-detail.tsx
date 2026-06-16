'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart, 
  ShoppingBag, 
  Minus, 
  Plus, 
  Star, 
  Truck, 
  RotateCcw, 
  Shield,
  ChevronLeft,
  ChevronRight,
  Check
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useCart } from '@/hooks/use-cart'
import { useWishlist } from '@/hooks/use-wishlist'
import { formatPrice } from '@/lib/products'
import { cn } from '@/lib/utils'
import type { Product } from '@/types'
import { toast } from 'sonner'

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || '')
  const [quantity, setQuantity] = useState(1)
  
  const cart = useCart()
  const wishlist = useWishlist()
  const isInWishlist = wishlist.isInWishlist(product.id)

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 0 && !product.sizes.includes('One Size')) {
      toast.error('Please select a size')
      return
    }
    
    const size = selectedSize || product.sizes[0] || 'One Size'
    cart.addItem(product, quantity, size, selectedColor)
    cart.openCart()
    toast.success(`${product.name} added to cart`)
  }

  const handleToggleWishlist = () => {
    wishlist.toggleItem(product)
    toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const discountPercentage = product.compareAtPrice 
    ? Math.round((1 - product.priceInCents / product.compareAtPrice) * 100)
    : 0

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
      {/* Image Gallery */}
      <div className="space-y-4">
        {/* Main Image */}
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-secondary">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              <Image
                src={product.images[selectedImage]}
                alt={`${product.name} - Image ${selectedImage + 1}`}
                fill
                priority
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {product.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.isNewArrival && (
              <span className="px-3 py-1.5 bg-primary text-primary-foreground text-sm font-medium rounded">
                NEW
              </span>
            )}
            {product.isOnSale && discountPercentage > 0 && (
              <span className="px-3 py-1.5 bg-destructive text-destructive-foreground text-sm font-medium rounded">
                -{discountPercentage}%
              </span>
            )}
          </div>
        </div>

        {/* Thumbnails */}
        {product.images.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  "relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-all",
                  selectedImage === index 
                    ? "border-primary" 
                    : "border-transparent hover:border-muted-foreground"
                )}
              >
                <Image
                  src={image}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        {/* Category */}
        <div className="text-sm text-muted-foreground uppercase tracking-wider">
          {product.category} {product.subcategory && `/ ${product.subcategory}`}
        </div>

        {/* Name */}
        <h1 className="font-serif text-3xl md:text-4xl font-bold">{product.name}</h1>

        {/* Rating */}
        {product.reviewCount > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-5 w-5",
                    i < Math.floor(product.rating)
                      ? "fill-primary text-primary"
                      : "text-muted"
                  )}
                />
              ))}
            </div>
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold">{formatPrice(product.priceInCents)}</span>
          {product.compareAtPrice && (
            <span className="text-xl text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed">
          {product.description}
        </p>

        {/* Color Selection */}
        {product.colors.length > 0 && (
          <div>
            <label className="block text-sm font-medium mb-3">
              Color: <span className="font-normal text-muted-foreground">{selectedColor}</span>
            </label>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={cn(
                    "w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center",
                    selectedColor === color.name 
                      ? "border-primary scale-110" 
                      : "border-border hover:scale-105"
                  )}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                >
                  {selectedColor === color.name && (
                    <Check className={cn(
                      "h-5 w-5",
                      color.hex === '#FFFFFF' || color.hex === '#F5F5DC' 
                        ? "text-foreground" 
                        : "text-white"
                    )} />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        {product.sizes.length > 0 && !product.sizes.includes('One Size') && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium">
                Size: <span className="font-normal text-muted-foreground">{selectedSize || 'Select a size'}</span>
              </label>
              <button className="text-sm text-primary hover:underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "min-w-[50px] px-4 py-2.5 text-sm font-medium border rounded-md transition-all",
                    selectedSize === size
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-foreground"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div>
          <label className="block text-sm font-medium mb-3">Quantity</label>
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-border rounded-md">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-accent transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-accent transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <span className="text-sm text-muted-foreground">
              {product.stock > 10 
                ? 'In Stock' 
                : product.stock > 0 
                  ? `Only ${product.stock} left` 
                  : 'Out of Stock'}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button 
            size="lg" 
            className="flex-1"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={handleToggleWishlist}
          >
            <Heart className={cn(
              "h-5 w-5",
              isInWishlist && "fill-primary text-primary"
            )} />
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
          <div className="text-center">
            <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-xs font-medium">Free Shipping</p>
            <p className="text-xs text-muted-foreground">Over $200</p>
          </div>
          <div className="text-center">
            <RotateCcw className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-xs font-medium">Easy Returns</p>
            <p className="text-xs text-muted-foreground">30-day policy</p>
          </div>
          <div className="text-center">
            <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-xs font-medium">Secure Payment</p>
            <p className="text-xs text-muted-foreground">Encrypted</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="description" className="pt-6">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="description">Details</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-4 text-muted-foreground">
            <p className="mb-4">{product.description}</p>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Premium quality materials</li>
              <li>Ethically sourced and manufactured</li>
              <li>Available in multiple colors</li>
              <li>Machine washable (check care label)</li>
            </ul>
          </TabsContent>
          <TabsContent value="shipping" className="mt-4 text-muted-foreground">
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5" />
                <span>Free standard shipping on orders over $200</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5" />
                <span>Express shipping available (2-3 business days)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5" />
                <span>International shipping to 50+ countries</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-primary mt-0.5" />
                <span>30-day hassle-free returns</span>
              </li>
            </ul>
          </TabsContent>
          <TabsContent value="reviews" className="mt-4">
            <div className="text-center py-8 text-muted-foreground">
              <p>No reviews yet. Be the first to review this product!</p>
              <Button variant="outline" className="mt-4">Write a Review</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
