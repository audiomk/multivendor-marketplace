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

    await connectDB()

    const user = await User.findById((session.user as any).id)
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // If vendor already has a Stripe account, just refresh the link
    let accountId = user.vendorProfile?.stripeAccountId

    if (!accountId) {
      const account = await stripe.accounts.create({
        type: 'express',
        email: user.email,
        capabilities: {
          card_payments: { requested: true },
          transfers:     { requested: true },
        },
      })

      accountId = account.id

      // Save Stripe account ID to vendor profile
      await User.findByIdAndUpdate(user._id, {
        'vendorProfile.stripeAccountId': accountId,
      })
    }

    // Generate onboarding link
    const accountLink = await stripe.accountLinks.create({
      account:     accountId,
      refresh_url: `${process.env.NEXT_PUBLIC_URL}/vendor/stripe-connect/refresh`,
      return_url:  `${process.env.NEXT_PUBLIC_URL}/vendor/stripe-connect/success`,
      type:        'account_onboarding',
    })

    return NextResponse.json({ url: accountLink.url })

  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}