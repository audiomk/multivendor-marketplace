import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session  = await getServerSession(authConfig)
    const vendorId = (session?.user as any)?.id
    if (!vendorId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    await connectDB()
    const product = await Product.findOneAndUpdate(
      { _id: params.id, vendorId },  // vendor can only edit their own
      await req.json(),
      { new: true }
    )
    if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(product)
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session  = await getServerSession(authConfig)
    const vendorId = (session?.user as any)?.id
    if (!vendorId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    await connectDB()
    await Product.findOneAndUpdate(
      { _id: params.id, vendorId },
      { isActive: false }   // soft delete
    )
    return NextResponse.json({ message: 'Product removed' })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}