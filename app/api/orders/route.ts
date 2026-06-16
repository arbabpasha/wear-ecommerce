import { NextRequest, NextResponse } from 'next/server'
import { db, StoredOrder } from '@/lib/db'

function generateOrderId() {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `VLT-${timestamp}-${random}`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { shippingAddress, items, subtotal, tax, shipping, discount, total, couponCode } = body

    if (!shippingAddress || !items || items.length === 0) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const order: StoredOrder = {
      id: generateOrderId(),
      status: 'pending',
      paymentMethod: 'cod',
      subtotal,
      tax,
      shipping,
      discount: discount ?? 0,
      total,
      couponCode: couponCode || undefined,
      shippingAddress,
      items,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    db.orders.create(order)

    return NextResponse.json({ success: true, order }, { status: 201 })
  } catch (err) {
    console.error('Order creation error:', err)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function GET() {
  const orders = db.orders.getAll()
  return NextResponse.json({ orders })
}
