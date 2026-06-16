'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { ArrowLeft, Truck, ShieldCheck, PackageCheck, Tag } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCart } from '@/hooks/use-cart'
import { formatPrice } from '@/lib/products'
import { toast } from 'sonner'

const schema = z.object({
  firstName:  z.string().min(1, 'First name is required'),
  lastName:   z.string().min(1, 'Last name is required'),
  email:      z.string().email('Valid email is required'),
  phone:      z.string().min(7, 'Phone number is required'),
  street:     z.string().min(5, 'Street address is required'),
  city:       z.string().min(2, 'City is required'),
  state:      z.string().min(2, 'State is required'),
  postalCode: z.string().min(3, 'Postal code is required'),
  country:    z.string().min(2, 'Country is required'),
})

type FormData = z.infer<typeof schema>

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getSubtotal, clearCart } = useCart()

  const [couponCode,      setCouponCode]      = useState('')
  const [discount,        setDiscount]        = useState(0)
  const [appliedCoupon,   setAppliedCoupon]   = useState<string | null>(null)
  const [isApplying,      setIsApplying]      = useState(false)
  const [isPlacingOrder,  setIsPlacingOrder]  = useState(false)

  const subtotal = getSubtotal()
  const shipping = subtotal >= 20000 ? 0 : 1500
  const tax      = Math.round(subtotal * 0.08)
  const total    = subtotal + shipping + tax - discount

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <PackageCheck className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">Add items to your cart before checking out.</p>
            <Button asChild><Link href="/products">Shop Now</Link></Button>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) { toast.error('Enter a coupon code'); return }
    setIsApplying(true)
    try {
      const res  = await fetch('/api/coupons/validate', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ code: couponCode, subtotal }),
      })
      const data = await res.json()
      if (!res.ok) { toast.error(data.error); return }
      setDiscount(data.coupon.discount)
      setAppliedCoupon(data.coupon.code)
      toast.success(`Coupon applied — you save ${formatPrice(data.coupon.discount)}!`)
    } catch {
      toast.error('Could not apply coupon')
    } finally {
      setIsApplying(false)
    }
  }

  const onSubmit = async (form: FormData) => {
    setIsPlacingOrder(true)
    try {
      const res = await fetch('/api/orders', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          shippingAddress: form,
          items: items.map(i => ({
            productId:    i.productId,
            productName:  i.product.name,
            productImage: i.product.images[0] ?? '',
            size:         i.size,
            color:        i.color,
            quantity:     i.quantity,
            priceInCents: i.product.priceInCents,
          })),
          subtotal,
          tax,
          shipping,
          discount,
          total,
          couponCode: appliedCoupon,
        }),
      })
      const data = await res.json()
      if (!res.ok) { toast.error(data.error || 'Failed to place order'); return }
      clearCart()
      router.push(`/order-confirmation?orderId=${data.order.id}`)
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsPlacingOrder(false)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-8 flex items-center gap-2">
            <Link href="/cart" className="flex items-center gap-1 hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> Back to Cart
            </Link>
          </nav>

          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8">Checkout</h1>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* LEFT — Form */}
              <div className="lg:col-span-2 space-y-8">

                {/* Contact Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <h2 className="font-serif text-xl font-semibold mb-5">Contact Information</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" {...register('firstName')} className="mt-1" />
                      {errors.firstName && <p className="text-destructive text-xs mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" {...register('lastName')} className="mt-1" />
                      {errors.lastName && <p className="text-destructive text-xs mt-1">{errors.lastName.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" {...register('email')} className="mt-1" />
                      {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" {...register('phone')} className="mt-1" />
                      {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                </motion.div>

                {/* Shipping Address */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <h2 className="font-serif text-xl font-semibold mb-5 flex items-center gap-2">
                    <Truck className="h-5 w-5" /> Shipping Address
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="street">Street Address</Label>
                      <Input id="street" placeholder="123 Main Street, Apt 4B" {...register('street')} className="mt-1" />
                      {errors.street && <p className="text-destructive text-xs mt-1">{errors.street.message}</p>}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input id="city" {...register('city')} className="mt-1" />
                        {errors.city && <p className="text-destructive text-xs mt-1">{errors.city.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="state">State / Province</Label>
                        <Input id="state" {...register('state')} className="mt-1" />
                        {errors.state && <p className="text-destructive text-xs mt-1">{errors.state.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="postalCode">Postal Code</Label>
                        <Input id="postalCode" {...register('postalCode')} className="mt-1" />
                        {errors.postalCode && <p className="text-destructive text-xs mt-1">{errors.postalCode.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="country">Country</Label>
                        <Input id="country" placeholder="India" {...register('country')} className="mt-1" />
                        {errors.country && <p className="text-destructive text-xs mt-1">{errors.country.message}</p>}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Payment Method */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-card border border-border rounded-xl p-6"
                >
                  <h2 className="font-serif text-xl font-semibold mb-5 flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5" /> Payment Method
                  </h2>
                  <label className="flex items-center gap-4 p-4 border-2 border-primary rounded-xl cursor-pointer bg-primary/5">
                    <input type="radio" name="payment" value="cod" defaultChecked readOnly className="accent-primary w-4 h-4" />
                    <div>
                      <p className="font-medium">Cash on Delivery (COD)</p>
                      <p className="text-sm text-muted-foreground">Pay in cash when your order arrives at your door.</p>
                    </div>
                    <span className="ml-auto text-2xl">💵</span>
                  </label>
                </motion.div>

              </div>

              {/* RIGHT — Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-xl p-6 sticky top-24 space-y-6">
                  <h2 className="font-serif text-xl font-semibold">Order Summary</h2>

                  {/* Items */}
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {items.map(item => (
                      <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-3">
                        <div className="relative w-14 h-18 rounded-lg overflow-hidden bg-secondary shrink-0">
                          <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                          <span className="absolute -top-1 -right-1 bg-foreground text-background text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                            {item.quantity}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">{item.size} / {item.color}</p>
                          <p className="text-sm font-medium mt-1">{formatPrice(item.product.priceInCents * item.quantity)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Tag className="inline h-4 w-4 mr-1" />
                      Coupon Code
                    </label>
                    {appliedCoupon ? (
                      <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded-lg px-3 py-2">
                        <span className="text-sm font-medium text-green-600 dark:text-green-400">{appliedCoupon} applied!</span>
                        <button type="button" onClick={() => { setAppliedCoupon(null); setDiscount(0); setCouponCode('') }}
                          className="text-xs text-muted-foreground hover:text-destructive">Remove</button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Input placeholder="Enter code" value={couponCode} onChange={e => setCouponCode(e.target.value)} />
                        <Button type="button" variant="outline" onClick={handleApplyCoupon} disabled={isApplying}>
                          {isApplying ? '...' : 'Apply'}
                        </Button>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">Try: SAVE10, SAVE20, VELTRIX15, FREESHIP</p>
                  </div>

                  {/* Totals */}
                  <div className="space-y-2 text-sm border-t border-border pt-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax (8%)</span>
                      <span>{formatPrice(tax)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-green-600 dark:text-green-400">
                        <span>Discount</span>
                        <span>-{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-semibold text-base border-t border-border pt-2 mt-2">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  {/* Place Order */}
                  <Button type="submit" className="w-full" size="lg" disabled={isPlacingOrder}>
                    {isPlacingOrder ? 'Placing Order...' : '🛒 Place Order (COD)'}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By placing your order you agree to our Terms & Conditions.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
