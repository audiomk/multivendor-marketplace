'use client'
import { useState } from 'react'

export default function AdminSettingsPage() {
  const [commission, setCommission] = useState(10)
  const [saved,      setSaved]      = useState(false)

  const save = async () => {
    await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ defaultCommission: commission }),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold mb-6">Platform Settings</h1>
      <div className="bg-white rounded-xl shadow p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium mb-1">
            Default Commission Rate (%)
          </label>
          <p className="text-gray-500 text-xs mb-2">
            Applied to new vendors. Existing vendors keep their individual rates.
          </p>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={0}
              max={50}
              value={commission}
              onChange={e => setCommission(Number(e.target.value))}
              className="w-24 border rounded-lg px-3 py-2 outline-none
                         focus:ring-2 focus:ring-yellow-400"
            />
            <span className="text-gray-500">%</span>
            <button
              onClick={save}
              className="bg-yellow-400 text-black px-4 py-2 rounded-lg
                         font-semibold hover:bg-yellow-500 transition"
            >
              {saved ? '✓ Saved!' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}