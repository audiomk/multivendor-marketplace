'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const CONFIG = {
  approve: { label: 'Approve', style: 'bg-green-100 text-green-700 hover:bg-green-200' },
  reject:  { label: 'Reject',  style: 'bg-red-100 text-red-700 hover:bg-red-200' },
  suspend: { label: 'Suspend', style: 'bg-orange-100 text-orange-700 hover:bg-orange-200' },
}

export default function ApproveVendorButton({
  id, action
}: {
  id: string
  action: 'approve' | 'reject' | 'suspend'
}) {
  const router  = useRouter()
  const [loading, setLoading] = useState(false)
  const { label, style } = CONFIG[action]

  const handle = async () => {
    if (!confirm(`${label} this vendor?`)) return
    setLoading(true)
    await fetch(`/api/admin/vendors/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action }),
    })
    setLoading(false)
    router.refresh()
  }

  return (
    <button
      onClick={handle}
      disabled={loading}
      className={`px-3 py-1 rounded-lg text-xs font-medium transition
                  disabled:opacity-50 ${style}`}
    >
      {loading ? '...' : label}
    </button>
  )
}