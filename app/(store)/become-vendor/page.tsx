'use client'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function BecomeVendorPage() {
  const { data: session, update } = useSession()
  const router = useRouter()
  const [form, setForm] = useState({ storeName: '', storeSlug: '', bio: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/vendor/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      await update() // refresh session
      router.push('/vendor/pending')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-white rounded-xl shadow p-8 mt-10">
      <h1 className="text-2xl font-bold mb-2">Become a Vendor</h1>
      <p className="text-gray-500 mb-6">
        Set up your store and start selling today.
      </p>

      {error && (
        <p className="bg-red-50 text-red-600 px-4 py-2 rounded mb-4">{error}</p>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Store Name</label>
          <input
            value={form.storeName}
            onChange={e => setForm({ ...form, storeName: e.target.value })}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="e.g. Bob's Electronics"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Store URL Slug</label>
          <div className="flex items-center border rounded-lg overflow-hidden">
            <span className="bg-gray-100 px-3 py-2 text-gray-500 text-sm">
              markethub.com/store/
            </span>
            <input
              value={form.storeSlug}
              onChange={e => setForm({
                ...form,
                storeSlug: e.target.value.toLowerCase().replace(/\s+/g, '-')
              })}
              className="flex-1 px-3 py-2 outline-none"
              placeholder="bobs-electronics"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Store Bio</label>
          <textarea
            value={form.bio}
            onChange={e => setForm({ ...form, bio: e.target.value })}
            className="w-full border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-yellow-400"
            rows={3}
            placeholder="Tell customers about your store..."
          />
        </div>
        <button
          onClick={handleSubmit}
          disabled={loading || !form.storeName || !form.storeSlug}
          className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold
                     hover:bg-yellow-500 transition disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Apply to Sell'}
        </button>
      </div>
    </div>
  )
}