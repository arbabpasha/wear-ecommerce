import { NextRequest, NextResponse } from 'next/server'
import { COUPONS } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { code, subtotal } = await req.json()

    if (!code) {
      return NextResponse.json({ error: 'Coupon code is required' }, { status: 400 })
    }

    const coupon = COUPONS.find(c => c.code === code.toUpperCase().trim())

    if (!coupon) {
      return NextResponse.json({ error: 'Invalid coupon code' }, { status: 404 })
    }

    if (subtotal < coupon.minOrder) {
      return NextResponse.json({
        error: `Minimum order of $${(coupon.minOrder / 100).toFixed(2)} required for this coupon`,
      }, { status: 400 })
    }

    const discount =
      coupon.discountType === 'percentage'
        ? Math.round(subtotal * (coupon.discountValue / 100))
        : coupon.discountValue

    return NextResponse.json({
      success: true,
      coupon: {
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
        discount,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to validate coupon' }, { status: 500 })
  }
}
