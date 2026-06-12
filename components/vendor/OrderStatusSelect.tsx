'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const STATUSES = ['pending', 'processing', 'shipped', 'delivered']

export default function OrderStatusSelect({
  orderId, vendorId, currentStatus
}: {
  orderId: string
  vendorId: string
  currentStatus: string
}) {
  const [status,  setStatus]  = useState(currentStatus)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleChange = async (newStatus: string) => {
    setLoading(true)
    await fetch(`/api/vendor/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus, vendorId }),
    })
    setStatus(newStatus)
    setLoading(false)
    router.refresh()
  }

  return (
    <select
      value={status}
      onChange={e => handleChange(e.target.value)}
      disabled={loading}
      className="border rounded-lg px-3 py-1 text-sm"
    >
      {STATUSES.map(s => (
        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
      ))}
    </select>
  )
}