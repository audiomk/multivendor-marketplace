'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Toys']

export default function ProductForm({ product }: { product?: any }) {
  const router  = useRouter()
  const editing = !!product

  const [form, setForm] = useState({
    name:        product?.name        || '',
    description: product?.description || '',
    price:       product?.price       || '',
    stock:       product?.stock       || '',
    category:    product?.category    || '',
    images:      product?.images?.join(', ') || '',
  })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const set = (key: string, val: string) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = async () => {
    setLoading(true)
    setError('')
    try {
      const body = {
        ...form,
        price:  parseFloat(form.price),
        stock:  parseInt(form.stock),
        images: form.images.split(',').map((s: string) => s.trim()).filter(Boolean),
        slug:   form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      }

      const url    = editing ? `/api/vendor/products/${product._id}` : '/api/vendor/products'
      const method = editing ? 'PUT' : 'POST'

      const res  = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      router.push('/vendor/products')
      router.refresh()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl bg-white rounded-xl shadow p-8">
      <h1 className="text-2xl font-bold mb-6">
        {editing ? 'Edit Product' : 'Add New Product'}
      </h1>

      {error && (
        <p className="bg-red-50 text-red-600 px-4 py-2 rounded mb-4">{error}</p>
      )}

      <div className="space-y-4">
        {[
          { label: 'Product Name', key: 'name',        type: 'text' },
          { label: 'Price ($)',    key: 'price',       type: 'number' },
          { label: 'Stock',        key: 'stock',       type: 'number' },
          { label: 'Image URLs (comma separated)', key: 'images', type: 'text' },
        ].map(({ label, key, type }) => (
          <div key={key}>
            <label className="block text-sm font-medium mb-1">{label}</label>
            <input
              type={type}
              value={(form as any)[key]}
              onChange={e => set(key, e.target.value)}
              className="w-full border rounded-lg px-4 py-2 outline-none
                         focus:ring-2 focus:ring-yellow-400"
            />
          </div>
        ))}

        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            value={form.category}
            onChange={e => set('category', e.target.value)}
            className="w-full border rounded-lg px-4 py-2 outline-none
                       focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">Select category</option>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            value={form.description}
            onChange={e => set('description', e.target.value)}
            rows={4}
            className="w-full border rounded-lg px-4 py-2 outline-none
                       focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold
                     hover:bg-yellow-500 transition disabled:opacity-50"
        >
          {loading ? 'Saving...' : editing ? 'Update Product' : 'Add Product'}
        </button>
      </div>
    </div>
  )
}