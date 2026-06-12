import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'
import type { NextAuthOptions } from 'next-auth'

export const authConfig: NextAuthOptions = {
  pages: {
    signIn: '/login',
  },
  session: { strategy: 'jwt' },

  callbacks: {
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        token.id            = user.id
        token.role          = user.role
        token.vendorProfile = user.vendorProfile
      }
      return token
    },

    async session({ session, token }: { session: any; token: any }) {
      if (token) {
        session.user.id            = token.id
        session.user.role          = token.role
        session.user.vendorProfile = token.vendorProfile
      }
      return session
    },
  },

  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',    type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        await connectDB()

        const user = await User.findOne({ email: credentials.email })
          .select('+password')
          .lean<any>()

        if (!user) return null

        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        )
        if (!isValid) return null

        return {
          id:            user._id.toString(),
          name:          user.name,
          email:         user.email,
          role:          user.role,
          vendorProfile: user.vendorProfile ?? null,
        }
      },
    }),
  ],
}