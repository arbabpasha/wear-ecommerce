import fs from 'fs'
import path from 'path'

const DATA_DIR = path.join(process.cwd(), 'data')

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
}

function readJson<T>(filename: string, fallback: T): T {
  ensureDir()
  const file = path.join(DATA_DIR, filename)
  if (!fs.existsSync(file)) return fallback
  try { return JSON.parse(fs.readFileSync(file, 'utf-8')) } catch { return fallback }
}

function writeJson<T>(filename: string, data: T) {
  ensureDir()
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2))
}

export interface StoredAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  street: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface StoredOrderItem {
  productId: string
  productName: string
  productImage: string
  size: string
  color: string
  quantity: number
  priceInCents: number
}

export interface StoredOrder {
  id: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  paymentMethod: 'cod'
  subtotal: number
  tax: number
  shipping: number
  discount: number
  total: number
  couponCode?: string
  shippingAddress: StoredAddress
  items: StoredOrderItem[]
  createdAt: string
  updatedAt: string
}

export interface Subscriber {
  email: string
  subscribedAt: string
}

// Hardcoded coupons
export const COUPONS = [
  { code: 'SAVE10',    discountType: 'percentage' as const, discountValue: 10, minOrder: 5000  },
  { code: 'SAVE20',    discountType: 'percentage' as const, discountValue: 20, minOrder: 10000 },
  { code: 'VELTRIX15', discountType: 'percentage' as const, discountValue: 15, minOrder: 7500  },
  { code: 'FREESHIP',  discountType: 'fixed'      as const, discountValue: 1500, minOrder: 0   },
]

export const db = {
  orders: {
    getAll: (): StoredOrder[] => readJson('orders.json', []),
    getById: (id: string): StoredOrder | undefined =>
      readJson<StoredOrder[]>('orders.json', []).find(o => o.id === id),
    create: (order: StoredOrder): StoredOrder => {
      const orders = readJson<StoredOrder[]>('orders.json', [])
      orders.unshift(order)
      writeJson('orders.json', orders)
      return order
    },
  },
  newsletter: {
    add: (email: string) => {
      const subs = readJson<Subscriber[]>('newsletter.json', [])
      if (!subs.find(s => s.email === email)) {
        subs.push({ email, subscribedAt: new Date().toISOString() })
        writeJson('newsletter.json', subs)
      }
    },
  },
}
