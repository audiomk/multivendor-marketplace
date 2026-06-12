'use client'
import { useState } from 'react'

export default function CommissionInput({
  vendorId, current
}: {
  vendorId: string
  current: number
}) {
  const [value,   setValue]   = useState(current)
  const [saved,   setSaved]   = useState(false)
  const [loading, setLoading] = useState(false)

  const save = async () => {
    setLoading(true)
    await fetch(`/api/admin/vendors/${vendorId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'commission', commission: value }),
    })
    setLoading(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        min={0}
        max={50}
        value={value}
        onChange={e => setValue(Number(e.target.value))}
        className="w-16 border rounded px-2 py-1 text-sm"
      />
      <span className="text-gray-400 text-xs">%</span>
      <button
        onClick={save}
        disabled={loading}
        className="text-xs text-blue-600 hover:underline disabled:opacity-50"
      >
        {saved ? '✓ Saved' : loading ? '...' : 'Save'}
      </button>
    </div>
  )
}