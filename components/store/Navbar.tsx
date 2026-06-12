'use client'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { ShoppingCart, MapPin, Search, Store, ChevronDown } from 'lucide-react'
import { useCart } from '@/lib/store/useCart'
import { useState } from 'react'

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Toys']

export default function Navbar() {
  const { data: session }  = useSession()
  const itemCount          = useCart(s => s.itemCount)
  const user               = session?.user as any
  const [cat, setCat]      = useState('All')

  return (
    <header className="sticky top-0 z-50">
      {/* Main bar */}
      <div className="bg-gray-900 text-white px-4 py-2 flex items-center gap-3">

        {/* Logo */}
        <Link href="/"
          className="text-white font-extrabold text-xl tracking-tight
                     border-2 border-transparent hover:border-white
                     px-2 py-1 rounded whitespace-nowrap">
          Market<span className="text-yellow-400">Hub</span>
        </Link>

        {/* Deliver to */}
        <div className="hidden md:flex flex-col leading-tight text-xs px-2
                        border-2 border-transparent hover:border-white
                        rounded cursor-pointer py-1">
          <span className="text-gray-400">Deliver to</span>
          <span className="font-bold flex items-center gap-1">
            <MapPin size={12} className="text-white" /> Zimbabwe
          </span>
        </div>

        {/* Search bar */}
        <div className="flex flex-1 rounded-lg overflow-hidden">
          <select
            value={cat}
            onChange={e => setCat(e.target.value)}
            className="bg-gray-200 text-black text-xs px-2 border-r border-gray-300
                       outline-none hidden md:block"
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <input
            type="text"
            placeholder="Search MarketHub"
            className="flex-1 px-4 py-2 text-black outline-none text-sm"
          />
          <button className="bg-yellow-400 hover:bg-yellow-500 px-4 text-black">
            <Search size={18} />
          </button>
        </div>

        {/* Account */}
        <div className="hidden md:flex flex-col leading-tight text-xs px-2
                        border-2 border-transparent hover:border-white
                        rounded cursor-pointer py-1 whitespace-nowrap">
          {session ? (
            <>
              <span className="text-gray-400">Hello, {user?.name?.split(' ')[0]}</span>
              <span
                className="font-bold flex items-center gap-1 cursor-pointer"
                onClick={() => signOut()}
              >
                Sign Out <ChevronDown size={12} />
              </span>
            </>
          ) : (
            <>
              <span className="text-gray-400">Hello, sign in</span>
              <Link href="/login" className="font-bold flex items-center gap-1">
                Account <ChevronDown size={12} />
              </Link>
            </>
          )}
        </div>

        {/* Orders */}
        <Link href="/account"
          className="hidden md:flex flex-col leading-tight text-xs px-2
                     border-2 border-transparent hover:border-white
                     rounded py-1 whitespace-nowrap">
          <span className="text-gray-400">Returns</span>
          <span className="font-bold">& Orders</span>
        </Link>

        {/* Vendor dashboard */}
        {user?.role === 'vendor' && (
          <Link href="/vendor/dashboard"
            className="hidden md:flex flex-col leading-tight text-xs px-2
                       border-2 border-transparent hover:border-white
                       rounded py-1 whitespace-nowrap">
            <span className="text-gray-400">Vendor</span>
            <span className="font-bold flex items-center gap-1">
              <Store size={12} /> Dashboard
            </span>
          </Link>
        )}

        {/* Cart */}
        <Link href="/cart"
          className="flex items-end gap-1 px-2 border-2 border-transparent
                     hover:border-white rounded py-1">
          <div className="relative">
            <ShoppingCart size={28} />
            {itemCount() > 0 && (
              <span className="absolute -top-2 -right-1 bg-yellow-400 text-black
                               text-xs font-bold rounded-full w-5 h-5
                               flex items-center justify-center">
                {itemCount()}
              </span>
            )}
          </div>
          <span className="font-bold text-sm hidden md:block">Cart</span>
        </Link>
      </div>

      {/* Sub-nav */}
      <div className="bg-gray-800 text-white text-sm px-4 py-1 flex items-center gap-4">
        <button className="flex items-center gap-1 hover:text-yellow-400 font-medium py-1">
          ☰ All
        </button>
        {['Today\'s Deals', 'New Arrivals', 'Best Sellers', 'Become a Vendor'].map(item => (
          <Link
            key={item}
            href={item === 'Become a Vendor' ? '/become-vendor' : '/search'}
            className="hover:text-yellow-400 py-1 whitespace-nowrap hidden md:block"
          >
            {item}
          </Link>
        ))}
      </div>
    </header>
  )
}