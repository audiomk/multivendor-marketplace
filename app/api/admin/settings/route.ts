import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authConfig)
    if ((session?.user as any)?.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { defaultCommission } = await req.json()

    // Apply to all vendors who haven't had a custom rate set
    await connectDB()
    await User.updateMany(
      { role: 'vendor', 'vendorProfile.commission': 10 },
      { 'vendorProfile.commission': defaultCommission }
    )

    return NextResponse.json({ message: 'Settings saved' })
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}