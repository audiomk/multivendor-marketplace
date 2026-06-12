import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { stripe } from '@/lib/stripe'
import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authConfig)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { items, shippingAddress } = await req.json()
    // items = [{ productId, vendorId, name, price, quantity }]

    await connectDB()

    // Group items by vendor
    const vendorMap: Record<string, typeof items> = {}
    for (const item of items) {
      if (!vendorMap[item.vendorId]) vendorMap[item.vendorId] = []
      vendorMap[item.vendorId].push(item)
    }

    const totalAmount = items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity, 0
    )

    // Build line items for Stripe
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency:     'usd',
        unit_amount:  Math.round(item.price * 100),
        product_data: { name: item.name },
      },
      quantity: item.quantity,
    }))

    // Build transfer_group so we can split later in webhook
    const transferGroup = `order_${Date.now()}`

    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items:           lineItems,
      mode:                 'payment',
      success_url: `${process.env.NEXT_PUBLIC_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:  `${process.env.NEXT_PUBLIC_URL}/cart`,
      metadata: {
        buyerId:         (session.user as any).id,
        transferGroup,
        vendorIds:       Object.keys(vendorMap).join(','),
        shippingAddress: JSON.stringify(shippingAddress),
        cartItems:       JSON.stringify(items),
      },
      payment_intent_data: {
        transfer_group: transferGroup,
      },
    })

    return NextResponse.json({ url: checkoutSession.url })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}