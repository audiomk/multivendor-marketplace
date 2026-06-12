import Link from 'next/link'
import { LayoutDashboard, Package, ShoppingBag, DollarSign, Settings } from 'lucide-react'

const navItems = [
  { href: '/vendor/dashboard',  label: 'Overview',  icon: LayoutDashboard },
  { href: '/vendor/products',   label: 'Products',  icon: Package },
  { href: '/vendor/orders',     label: 'Orders',    icon: ShoppingBag },
  { href: '/vendor/earnings',   label: 'Earnings',  icon: DollarSign },
  { href: '/vendor/settings',   label: 'Settings',  icon: Settings },
]

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 text-white flex flex-col py-6 px-4 shrink-0">
        <h2 className="text-lg font-bold text-yellow-400 mb-8 px-2">Vendor Panel</h2>
        <nav className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg
                         hover:bg-gray-800 text-gray-300 hover:text-white transition text-sm">
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  )
}