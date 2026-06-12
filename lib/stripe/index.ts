import Stripe from 'stripe'

const secretKey = process.env.STRIPE_SECRET_KEY
if (!secretKey) throw new Error('Missing STRIPE_SECRET_KEY')

export const stripe = new Stripe(secretKey, {
  // Update this to match your SDK's expected type literal
  apiVersion: '2026-05-27.dahlia', 
  typescript: true,
})