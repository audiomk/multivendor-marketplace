import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'
import bcrypt from 'bcryptjs'

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json()

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields required' }, { status: 400 })
    }

    await connectDB()

    const existing = await User.findOne({ email })
    if (existing) {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await User.create({ name, email, password: hashedPassword })

    return NextResponse.json({
      message: 'Account created',
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    }, { status: 201 })

  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}