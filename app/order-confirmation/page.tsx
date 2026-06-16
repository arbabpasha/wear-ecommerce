'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2, Truck, MapPin, Package, ArrowRight } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/products'
import type { StoredOrder } from '@/lib/db'

function OrderConfirmationContent() {
  const params   = useSearchParams()
  const orderId  = params.get('orderId')
  const [order,   setOrder]   = useState<StoredOrder | null>(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(false)

  useEffect(() => {
    if (!orderId) { setError(true); setLoading(false); return }
    fetch(`/api/orders/${orderId}`)
      .then(r => r.json())
      .then(data => { if (data.order) setOrder(data.order); else setError(true) })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [orderId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center px-4">
        <div>
          <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Order not found</h2>
          <Button asChild className="mt-4"><Link href="/products">Continue Shopping</Link></Button>
        </div>
      </div>
    )
  }

  const addr = order.shippingAddress

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-3xl">

        {/* Success banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-10"
        >
          <div className="flex justify-center mb-4">
            <CheckCircle2 className="h-20 w-20 text-green-500" strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">Order Placed Successfully!</h1>
          <p className="text-muted-foreground text-lg">
            Thank you, {addr.firstName}! Your order is confirmed.
          </p>
          <div className="inline-block mt-4 bg-secondary rounded-full px-5 py-2 text-sm font-mono font-medium">
            Order ID: {order.id}
          </div>
        </motion.div>

        <div className="space-y-6">

          {/* COD notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-5 flex gap-4 items-start"
          >
            <span className="text-3xl">💵</span>
            <div>
              <p className="font-semibold text-amber-700 dark:text-amber-400">Cash on Delivery</p>
              <p className="text-sm text-muted-foreground mt-1">
                Please keep <span className="font-medium">{formatPrice(order.total)}</span> ready when your package arrives.
                Our delivery partner will collect the payment at your doorstep.
              </p>
            </div>
          </motion.div>

          {/* Delivery timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Truck className="h-5 w-5" /> Delivery Timeline
            </h2>
            <div className="flex items-center gap-3 text-sm">
              {['Order Confirmed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map((step, i) => (
                <div key={step} className="flex items-center gap-3">
                  <div className={`flex flex-col items-center gap-1 ${i === 0 ? 'text-primary' : 'text-muted-foreground'}`}>
                    <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-primary' : 'bg-muted'}`} />
                    <span className="text-[10px] hidden sm:block text-center w-16">{step}</span>
                  </div>
                  {i < 4 && <div className={`flex-1 h-px ${i === 0 ? 'bg-primary' : 'bg-muted'}`} />}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Estimated delivery: <span className="font-medium text-foreground">3–5 business days</span>
            </p>
          </motion.div>

          {/* Order items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Package className="h-5 w-5" /> Items Ordered
            </h2>
            <div className="space-y-3">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium text-sm">{item.productName}</p>
                    <p className="text-xs text-muted-foreground">Size: {item.size} / Color: {item.color} × {item.quantity}</p>
                  </div>
                  <span className="text-sm font-medium">{formatPrice(item.priceInCents * item.quantity)}</span>
                </div>
              ))}
            </div>
            {/* Totals */}
            <div className="mt-4 pt-3 border-t border-border space-y-1 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span><span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span><span>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span><span>{formatPrice(order.tax)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600 dark:text-green-400">
                  <span>Discount</span><span>-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-border">
                <span>Total (COD)</span><span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </motion.div>

          {/* Shipping address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-card border border-border rounded-xl p-5"
          >
            <h2 className="font-semibold mb-3 flex items-center gap-2">
              <MapPin className="h-5 w-5" /> Delivering To
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="text-foreground font-medium">{addr.firstName} {addr.lastName}</span><br />
              {addr.street}<br />
              {addr.city}, {addr.state} {addr.postalCode}<br />
              {addr.country}<br />
              📞 {addr.phone} · ✉️ {addr.email}
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button asChild className="flex-1" size="lg">
              <Link href="/products">
                Continue Shopping <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="flex-1" size="lg">
              <Link href="/">Go to Home</Link>
            </Button>
          </motion.div>

        </div>
      </div>
    </main>
  )
}

export default function OrderConfirmationPage() {
  return (
    <>
      <Header />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      }>
        <OrderConfirmationContent />
      </Suspense>
      <Footer />
    </>
  )
}
