'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag, X, ArrowRight } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/hooks/use-wishlist'
import { useCart } from '@/hooks/use-cart'
import { formatPrice } from '@/lib/products'
import { toast } from 'sonner'

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlist()
  const cart = useCart()

  const handleAddToCart = (product: typeof items[0]) => {
    const defaultSize = product.sizes[0] || 'One Size'
    const defaultColor = product.colors[0]?.name || 'Default'
    cart.addItem(product, 1, defaultSize, defaultColor)
    removeItem(product.id)
    cart.openCart()
    toast.success(`${product.name} added to cart`)
  }

  const handleAddAllToCart = () => {
    items.forEach(product => {
      const defaultSize = product.sizes[0] || 'One Size'
      const defaultColor = product.colors[0]?.name || 'Default'
      cart.addItem(product, 1, defaultSize, defaultColor)
    })
    clearWishlist()
    cart.openCart()
    toast.success('All items added to cart')
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-8">
            <ol className="flex items-center gap-2">
              <li><a href="/" className="hover:text-foreground">Home</a></li>
              <li>/</li>
              <li className="text-foreground">Wishlist</li>
            </ol>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              My Wishlist
              {items.length > 0 && (
                <span className="text-muted-foreground font-normal text-2xl ml-2">
                  ({items.length})
                </span>
              )}
            </h1>
            {items.length > 0 && (
              <div className="flex gap-3">
                <Button variant="outline" onClick={clearWishlist}>
                  Clear All
                </Button>
                <Button onClick={handleAddAllToCart}>
                  Add All to Cart
                </Button>
              </div>
            )}
          </div>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Heart className="h-20 w-20 mx-auto text-muted-foreground/50 mb-6" />
              <h2 className="text-2xl font-semibold mb-3">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Save items you love to your wishlist. Review them anytime and easily 
                move them to your cart.
              </p>
              <Button asChild size="lg">
                <Link href="/products">
                  Explore Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {items.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-secondary mb-4">
                    <Link href={`/products/${product.slug}`}>
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </Link>

                    {/* Remove button */}
                    <button
                      onClick={() => removeItem(product.id)}
                      className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors"
                      aria-label="Remove from wishlist"
                    >
                      <X className="h-4 w-4" />
                    </button>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                      {product.isNewArrival && (
                        <span className="px-2.5 py-1 bg-primary text-primary-foreground text-xs font-medium rounded">
                          NEW
                        </span>
                      )}
                      {product.isOnSale && (
                        <span className="px-2.5 py-1 bg-destructive text-destructive-foreground text-xs font-medium rounded">
                          SALE
                        </span>
                      )}
                    </div>

                    {/* Add to cart button */}
                    <div className="absolute bottom-3 left-3 right-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                      <Button 
                        className="w-full"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingBag className="mr-2 h-4 w-4" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <Link href={`/products/${product.slug}`} className="block">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-medium line-clamp-1 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-medium">{formatPrice(product.priceInCents)}</span>
                      {product.compareAtPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(product.compareAtPrice)}
                        </span>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
