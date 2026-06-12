import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'
import { Order } from '@/models/Order'

export async function POST(req: Request) {
  const body = await req.text()
  const sig  = req.headers.get('stripe-signature')!

  let event

  try {
    event = stripe.webhooks.constructEvent(
      body, sig, process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return NextResponse.json({ error: 'Webhook signature failed' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session  = event.data.object as any
    const metadata = session.metadata

    await connectDB()

    const items:     any[] = JSON.parse(metadata.cartItems)
    const vendorIds: string[] = metadata.vendorIds.split(',')

    // Group items by vendor
    const vendorMap: Record<string, any[]> = {}
    for (const item of items) {
      if (!vendorMap[item.vendorId]) vendorMap[item.vendorId] = []
      vendorMap[item.vendorId].push(item)
    }

    const vendorOrders = []

    for (const vendorId of vendorIds) {
      const vendor = await User.findById(vendorId)
      if (!vendor?.vendorProfile?.stripeAccountId) continue

      const vendorItems   = vendorMap[vendorId]
      const subtotal      = vendorItems.reduce((s: number, i: any) => s + i.price * i.quantity, 0)
      const commission    = subtotal * (vendor.vendorProfile.commission / 100)
      const vendorPayout  = subtotal - commission

      // Transfer vendor's share to their Stripe account
      const transfer = await stripe.transfers.create({
        amount:         Math.round(vendorPayout * 100),
        currency:       'usd',
        destination:    vendor.vendorProfile.stripeAccountId,
        transfer_group: metadata.transferGroup,
      })

      vendorOrders.push({
        vendorId,
        items:          vendorItems,
        subtotal,
        commission,
        vendorPayout,
        status:         'pending',
        stripeTransferId: transfer.id,
      })
    }

    // Save order to DB
    await Order.create({
      buyerId:         metadata.buyerId,
      vendorOrders,
      shippingAddress: JSON.parse(metadata.shippingAddress),
      totalAmount:     session.amount_total / 100,
      paymentIntentId: session.payment_intent,
    })
  }

  return NextResponse.json({ received: true })
}