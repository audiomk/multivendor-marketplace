import type { DefaultSession } from 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id:            string
      role:          string
      vendorProfile: {
        storeName:       string
        storeSlug:       string
        isApproved:      boolean
        stripeAccountId: string
        commission:      number
      } | null
    } & DefaultSession['user']
  }
}