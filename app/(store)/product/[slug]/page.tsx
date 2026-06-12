'use client'

import { useEffect, useState, use as useReact } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/store/useCart'
import Reviews from '@/components/store/Reviews'

interface PageProps {
  params: Promise<{ slug: string }>
}

export default function ProductPage({ params }: PageProps) {
  // Unpack the async params Promise safely for Next.js 15+
  const resolvedParams = useReact(params)
  const slug = resolvedParams.slug

  const [product, setProduct] = useState<any>(null)
  const [qty, setQty]         = useState(1)
  const [added, setAdded]     = useState(false)
  const addItem = useCart(s => s.addItem)

  useEffect(() => {
    if (!slug) return

    fetch(`/api/products/${slug}`)
      .then(r => r.json())
      .then(setProduct)
  }, [slug])

  if (!product) return <p className="text-center py-20">Loading...</p>

  const vendor = product.vendorId

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      vendorId:  vendor?._id || vendor,
      name:      product.name,
      price:     product.price,
      image:     product.images?.[0] || '',
      quantity:  qty,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden">
            {product.images?.[0] ? (
              <Image src={product.images[0]} alt={product.name} fill
                className="object-contain p-4" />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">
                No image
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <p className="text-sm text-gray-500 mb-1">
              Sold by{' '}
              <Link href={`/store/${vendor?.vendorProfile?.storeSlug}`}
                className="text-blue-600 hover:underline">
                {vendor?.vendorProfile?.storeName || 'Unknown Store'}
              </Link>
            </p>
            <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-gray-900 mb-4">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-gray-600 mb-6">{product.description}</p>

            {/* Quantity */}
            <div className="flex items-center gap-3 mb-4">
              <label className="font-medium">Qty:</label>
              <select
                value={qty}
                onChange={e => setQty(Number(e.target.value))}
                className="border rounded px-3 py-1"
              >
                {[1, 2, 3, 4, 5].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold
                         text-lg hover:bg-yellow-500 transition disabled:opacity-50"
            >
              {product.stock === 0 ? 'Out of Stock' : added ? '✓ Added!' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section — Safely placed after the main product card grid */}
      <div className="bg-white rounded-xl shadow p-6">
        <Reviews slug={slug} />
      </div>
    </div>
  )
}