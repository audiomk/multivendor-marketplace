import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB()

    const product = await Product.findOne({ slug: params.slug, isActive: true })
      .populate('vendorId', 'name vendorProfile')
      .lean()

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json(product)
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}