'use client'
import { useEffect } from 'react'

export default function StripeConnectRefresh() {
  useEffect(() => {
    // Re-trigger the connect flow
    fetch('/api/vendor/stripe-connect', { method: 'POST' })
      .then(r => r.json())
      .then(data => { window.location.href = data.url })
  }, [])

  return <p style={{ padding: 40 }}>Redirecting to Stripe...</p>
}