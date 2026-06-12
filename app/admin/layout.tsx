import Link from 'next/link'
import { Users, Store, ShoppingBag, BarChart3, Settings } from 'lucide-react'

const navItems = [
  { href: '/admin/dashboard',  label: 'Overview',  icon: BarChart3 },
  { href: '/admin/vendors',    label: 'Vendors',   icon: Store },
  { href: '/admin/users',      label: 'Users',     icon: Users },
  { href: '/admin/orders',     label: 'Orders',    icon: ShoppingBag },
  { href: '/admin/settings',   label: 'Settings',  icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-56 bg-slate-900 text-white flex flex-col py-6 px-4 shrink-0">
        <h2 className="text-lg font-bold text-red-400 mb-8 px-2">Admin Panel</h2>
        <nav className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg
                         hover:bg-slate-800 text-gray-300 hover:text-white transition text-sm">
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  )
}