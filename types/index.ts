// Product types
export interface ProductColor {
  name: string
  hex: string
  image?: string
}

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  priceInCents: number
  compareAtPrice?: number
  images: string[]
  category: string
  subcategory?: string
  sizes: string[]
  colors: ProductColor[]
  stock: number
  rating: number
  reviewCount: number
  isFeatured: boolean
  isNewArrival: boolean
  isBestSeller: boolean
  isOnSale: boolean
  tags: string[]
  createdAt: string
}

export interface Category {
  id: string
  slug: string
  name: string
  description?: string
  image?: string
  parentId?: string
  displayOrder: number
}

// Cart types
export interface CartItem {
  productId: string
  product: Product
  quantity: number
  size: string
  color: string
}

export interface Cart {
  items: CartItem[]
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  couponCode?: string
}

// User types
export interface Profile {
  id: string
  firstName?: string
  lastName?: string
  email: string
  phone?: string
  avatarUrl?: string
  isAdmin: boolean
  createdAt: string
}

export interface Address {
  id: string
  userId: string
  label?: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault: boolean
}

// Order types
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded'

export interface OrderItem {
  id: string
  orderId: string
  productId: string
  productName: string
  productImage?: string
  size?: string
  color?: string
  quantity: number
  priceInCents: number
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  shippingAddress: Address
  stripePaymentIntentId?: string
  stripeCheckoutSessionId?: string
  couponCode?: string
  notes?: string
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

// Review types
export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title?: string
  content?: string
  isVerifiedPurchase: boolean
  createdAt: string
}

// Wishlist types
export interface WishlistItem {
  id: string
  userId: string
  productId: string
  product: Product
  createdAt: string
}

// Coupon types
export type DiscountType = 'percentage' | 'fixed'

export interface Coupon {
  id: string
  code: string
  discountType: DiscountType
  discountValue: number
  minOrderAmount: number
  maxUses?: number
  usedCount: number
  expiresAt?: string
  isActive: boolean
}

// Newsletter types
export interface NewsletterSubscriber {
  id: string
  email: string
  subscribedAt: string
}

// Filter types
export interface ProductFilters {
  category?: string
  subcategory?: string
  minPrice?: number
  maxPrice?: number
  sizes?: string[]
  colors?: string[]
  tags?: string[]
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'newest' | 'name'
  search?: string
}
