'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { 
  Minus, 
  Plus, 
  X, 
  ShoppingBag, 
  ArrowRight, 
  Tag,
  Truck
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCart } from '@/hooks/use-cart'
import { formatPrice } from '@/lib/products'
import { useState } from 'react'
import { toast } from 'sonner'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCart()
  const [couponCode, setCouponCode] = useState('')
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false)

  const subtotal = getSubtotal()
  const shipping = subtotal >= 20000 ? 0 : 1500
  const tax = Math.round(subtotal * 0.08) // 8% tax estimate
  const total = subtotal + shipping + tax

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      toast.error('Please enter a coupon code')
      return
    }
    setIsApplyingCoupon(true)
    try {
      const res  = await fetch('/api/coupons/validate', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ code: couponCode, subtotal }),
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || 'Invalid coupon code')
      } else {
        toast.success(`Coupon "${data.coupon.code}" applied!`)
      }
    } catch {
      toast.error('Could not validate coupon')
    } finally {
      setIsApplyingCoupon(false)
    }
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
              <li className="text-foreground">Shopping Bag</li>
            </ol>
          </nav>

          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8">Shopping Bag</h1>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <ShoppingBag className="h-20 w-20 mx-auto text-muted-foreground/50 mb-6" />
              <h2 className="text-2xl font-semibold mb-3">Your bag is empty</h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Looks like you haven&apos;t added anything to your bag yet. 
                Start shopping to fill it with amazing products!
              </p>
              <Button asChild size="lg">
                <Link href="/products">
                  Start Shopping
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                {/* Free shipping progress */}
                {subtotal < 20000 && (
                  <div className="bg-secondary/50 rounded-lg p-4 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Truck className="h-5 w-5 text-primary" />
                      <span className="font-medium">
                        Add {formatPrice(20000 - subtotal)} more for free shipping!
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all"
                        style={{ width: `${Math.min((subtotal / 20000) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Items list */}
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <motion.div
                      key={`${item.productId}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-4 p-4 bg-card border border-border rounded-xl"
                    >
                      {/* Image */}
                      <Link href={`/products/${item.product.slug}`} className="shrink-0">
                        <div className="relative w-28 h-36 rounded-lg overflow-hidden bg-secondary">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover hover:scale-105 transition-transform"
                          />
                        </div>
                      </Link>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-4">
                          <div>
                            <Link 
                              href={`/products/${item.product.slug}`}
                              className="font-medium hover:text-primary transition-colors line-clamp-1"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-sm text-muted-foreground mt-1 capitalize">
                              {item.product.category}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Size: {item.size} / Color: {item.color}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.productId, item.size, item.color)}
                            className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                            aria-label="Remove item"
                          >
                            <X className="h-5 w-5" />
                          </button>
                        </div>

                        <div className="flex items-end justify-between mt-4">
                          {/* Quantity */}
                          <div className="flex items-center border border-border rounded-md">
                            <button
                              onClick={() => updateQuantity(
                                item.productId, 
                                item.size, 
                                item.color, 
                                item.quantity - 1
                              )}
                              className="p-2 hover:bg-accent transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-10 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(
                                item.productId, 
                                item.size, 
                                item.color, 
                                item.quantity + 1
                              )}
                              className="p-2 hover:bg-accent transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="font-medium">
                              {formatPrice(item.product.priceInCents * item.quantity)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-sm text-muted-foreground">
                                {formatPrice(item.product.priceInCents)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Clear cart */}
                <div className="mt-6 flex justify-between items-center">
                  <Link 
                    href="/products"
                    className="text-sm text-primary hover:underline"
                  >
                    Continue Shopping
                  </Link>
                  <button 
                    onClick={clearCart}
                    className="text-sm text-muted-foreground hover:text-destructive transition-colors"
                  >
                    Clear Bag
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
                  <h2 className="font-serif text-xl font-semibold mb-6">Order Summary</h2>

                  {/* Coupon */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">
                      <Tag className="inline h-4 w-4 mr-1" />
                      Coupon Code
                    </label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                      />
                      <Button 
                        variant="outline" 
                        onClick={handleApplyCoupon}
                        disabled={isApplyingCoupon}
                      >
                        {isApplyingCoupon ? '...' : 'Apply'}
                      </Button>
                    </div>
                  </div>

                  {/* Totals */}
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estimated Tax</span>
                      <span>{formatPrice(tax)}</span>
                    </div>
                    <div className="border-t border-border pt-3 mt-3">
                      <div className="flex justify-between font-medium text-lg">
                        <span>Total</span>
                        <span>{formatPrice(total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <Button asChild className="w-full mt-6" size="lg">
                    <Link href="/checkout">
                      Proceed to Checkout
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>

                  {/* Payment Methods */}
                  <div className="mt-6 text-center">
                    <p className="text-xs text-muted-foreground mb-2">Secure checkout powered by</p>
                    <div className="flex justify-center gap-2">
                      {['Visa', 'MC', 'Amex', 'PayPal'].map((card) => (
                        <div 
                          key={card}
                          className="px-2 py-1 bg-secondary rounded text-xs font-medium"
                        >
                          {card}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
