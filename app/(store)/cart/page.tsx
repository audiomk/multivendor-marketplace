'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/lib/store/useCart'
import { Trash2 } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCart()

  if (items.length === 0) return (
    <div className="text-center py-20">
      <p className="text-2xl font-bold mb-4">Your cart is empty</p>
      <Link href="/" className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold">
        Start Shopping
      </Link>
    </div>
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Items */}
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        {items.map(item => (
          <div key={item.productId}
            className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
            <div className="relative w-20 h-20 bg-gray-100 rounded">
              {item.image && (
                <Image src={item.image} alt={item.name} fill
                  className="object-contain p-1" />
              )}
            </div>
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-gray-500 text-sm">${item.price.toFixed(2)} each</p>
            </div>
            <select
              value={item.quantity}
              onChange={e => updateQty(item.productId, Number(e.target.value))}
              className="border rounded px-2 py-1"
            >
              {[1,2,3,4,5,6,7,8,9,10].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
            <p className="font-bold w-20 text-right">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button onClick={() => removeItem(item.productId)}
              className="text-red-400 hover:text-red-600">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-white rounded-xl shadow p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <div className="flex justify-between mb-2 text-gray-600">
          <span>Subtotal</span>
          <span>${total().toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-4 text-gray-600">
          <span>Shipping</span>
          <span className="text-green-600">Free</span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t pt-4">
          <span>Total</span>
          <span>${total().toFixed(2)}</span>
        </div>
        <Link href="/checkout"
          className="block mt-6 bg-yellow-400 text-black text-center py-3
                     rounded-lg font-bold hover:bg-yellow-500 transition">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  )
}