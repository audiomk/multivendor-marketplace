import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { Review } from '@/models/Review'
import { Product } from '@/models/Product'

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB()
    const product = await Product.findOne({ slug: params.slug })
    if (!product) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const reviews = await Review.find({ productId: product._id })
      .populate('buyerId', 'name')
      .sort({ createdAt: -1 })
      .lean()

    return NextResponse.json(reviews)
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const session = await getServerSession(authConfig)
    if (!session) {
      return NextResponse.json({ error: 'Must be logged in' }, { status: 401 })
    }

    const { rating, comment } = await req.json()
    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be 1–5' }, { status: 400 })
    }

    await connectDB()

    const product = await Product.findOne({ slug: params.slug })
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    const buyerId = (session.user as any).id

    // Upsert — update if already reviewed, create if not
    await Review.findOneAndUpdate(
      { productId: product._id, buyerId },
      { rating, comment },
      { upsert: true, new: true }
    )

    // Recalculate product rating
    const reviews   = await Review.find({ productId: product._id })
    const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length

    await Product.findByIdAndUpdate(product._id, {
      rating:     Math.round(avgRating * 10) / 10,
      numReviews: reviews.length,
    })

    return NextResponse.json({ message: 'Review submitted' })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}