import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authConfig)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { storeName, storeSlug, bio } = await req.json()

    if (!storeName || !storeSlug) {
      return NextResponse.json({ error: 'Store name and slug required' }, { status: 400 })
    }

    await connectDB()

    // Check slug is unique
    const slugTaken = await User.findOne({ 'vendorProfile.storeSlug': storeSlug })
    if (slugTaken) {
      return NextResponse.json({ error: 'That store URL is already taken' }, { status: 409 })
    }

    await User.findByIdAndUpdate((session.user as any).id, {
      role: 'vendor',
      vendorProfile: {
        storeName,
        storeSlug,
        bio,
        isApproved: false, // admin must approve
        commission: 10,
      },
    })

    return NextResponse.json({ message: 'Application submitted' })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}