import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongoose'
import { Order } from '@/models/Order'

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const { status, vendorId } = await req.json()

    await connectDB()

    await Order.updateOne(
      { _id: params.id, 'vendorOrders.vendorId': vendorId },
      { $set: { 'vendorOrders.$.status': status } }
    )

    return NextResponse.json({ message: 'Status updated' })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}