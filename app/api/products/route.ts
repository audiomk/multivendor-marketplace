import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'

export async function GET(req: Request) {
  try {
    await connectDB()

    const { searchParams } = new URL(req.url)
    const query    = searchParams.get('q') || ''
    const category = searchParams.get('category') || ''
    const page     = parseInt(searchParams.get('page') || '1')
    const limit    = 12

    const filter: any = { isActive: true }
    if (query)    filter.name     = { $regex: query, $options: 'i' }
    if (category) filter.category = category

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate('vendorId', 'vendorProfile.storeName vendorProfile.storeSlug')
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ])

    return NextResponse.json({
      products,
      total,
      pages: Math.ceil(total / limit),
      page,
    })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}