'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/lib/store/useCart'
import { Star } from 'lucide-react'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n}
          size={12}
          className={n <= Math.round(rating)
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300 fill-gray-300'}
        />
      ))}
    </div>
  )
}

export default function ProductCard({ product }: { product: any }) {
  const addItem = useCart(s => s.addItem)

  return (
    <div className="card group flex flex-col">
      {/* Image */}
      <Link href={`/product/${product.slug}`}>
        <div className="relative h-48 bg-gray-50 overflow-hidden">
          {product.images?.[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-300 text-4xl">
              📦
            </div>
          )}
          {product.stock < 5 && product.stock > 0 && (
            <span className="absolute top-2 left-2 bg-red-500 text-white
                             text-xs px-2 py-0.5 rounded-full font-medium">
              Only {product.stock} left
            </span>
          )}
          {product.stock === 0 && (
            <span className="absolute top-2 left-2 bg-gray-500 text-white
                             text-xs px-2 py-0.5 rounded-full font-medium">
              Out of stock
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-blue-600 hover:underline mb-1 truncate">
          <Link href={`/store/${product.vendorId?.vendorProfile?.storeSlug || '#'}`}>
            {product.vendorId?.vendorProfile?.storeName || 'MarketHub Store'}
          </Link>
        </p>

        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium line-clamp-2 mb-1 hover:text-blue-600">
            {product.name}
          </h3>
        </Link>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-2">
          <Stars rating={product.rating || 0} />
          <span className="text-xs text-gray-500">
            ({product.numReviews || 0})
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto">
          <p className="text-lg font-bold text-gray-900">
            <span className="text-sm font-normal align-top">$</span>
            {Math.floor(product.price)}
            <span className="text-sm font-normal">
              .{String(product.price.toFixed(2)).split('.')[1]}
            </span>
          </p>
          <p className="text-xs text-green-600 font-medium">FREE delivery</p>
        </div>

        <button
          onClick={() => addItem({
            productId: product._id.toString(),
            vendorId:  product.vendorId?._id?.toString() || product.vendorId,
            name:      product.name,
            price:     product.price,
            image:     product.images?.[0] || '',
            quantity:  1,
          })}
          disabled={product.stock === 0}
          className="mt-3 w-full btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}