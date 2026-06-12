import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authConfig)
    if ((session?.user as any)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { action, commission } = await req.json()
    await connectDB()

    if (action === 'approve') {
      await User.findByIdAndUpdate(params.id, {
        'vendorProfile.isApproved': true,
      })
    }

    if (action === 'reject') {
      await User.findByIdAndUpdate(params.id, {
        role: 'buyer',
        vendorProfile: null,
      })
    }

    if (action === 'suspend') {
      await User.findByIdAndUpdate(params.id, {
        'vendorProfile.isApproved': false,
      })
    }

    if (action === 'commission') {
      await User.findByIdAndUpdate(params.id, {
        'vendorProfile.commission': commission,
      })
    }

    return NextResponse.json({ message: 'Updated' })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}