import Link from 'next/link'

export default function StripeConnectSuccess() {
  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h1>🎉 Stripe Connected!</h1>
      <p>Your payout account is set up. You can now receive payments.</p>
      <Link href="/vendor/dashboard">Go to Dashboard</Link>
    </div>
  )
}