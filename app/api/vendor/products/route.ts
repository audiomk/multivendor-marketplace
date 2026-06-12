import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authConfig)
    if (!session || (session.user as any).role !== 'vendor') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body     = await req.json()
    const vendorId = (session.user as any).id

    await connectDB()

    // Make slug unique if taken
    let slug      = body.slug
    const existing = await Product.findOne({ slug })
    if (existing) slug = `${slug}-${Date.now()}`

    const product = await Product.create({ ...body, slug, vendorId })
    return NextResponse.json(product, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}