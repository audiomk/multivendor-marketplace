import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'
import { Order } from '@/models/Order'
import { Product } from '@/models/Product'

async function getStats() {
  await connectDB()

  const [
    totalUsers,
    totalVendors,
    pendingVendors,
    totalProducts,
    orders,
  ] = await Promise.all([
    User.countDocuments({ role: 'buyer' }),
    User.countDocuments({ role: 'vendor', 'vendorProfile.isApproved': true }),
    User.countDocuments({ role: 'vendor', 'vendorProfile.isApproved': false }),
    Product.countDocuments({ isActive: true }),
    Order.find().lean(),
  ])

  const totalRevenue    = (orders as any[]).reduce((sum, o) => sum + (o.totalAmount || 0), 0)
  const totalCommission = (orders as any[]).reduce((sum, o) => {
    return sum + (o.vendorOrders || []).reduce((s: number, vo: any) => s + (vo.commission || 0), 0)
  }, 0)

  return {
    totalUsers,
    totalVendors,
    pendingVendors,
    totalProducts,
    totalOrders: orders.length,
    totalRevenue,
    totalCommission,
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const cards = [
    { label: 'Total Buyers',      value: stats.totalUsers,                        color: 'bg-blue-500' },
    { label: 'Active Vendors',    value: stats.totalVendors,                      color: 'bg-green-500' },
    { label: 'Pending Vendors',   value: stats.pendingVendors,                    color: 'bg-yellow-500' },
    { label: 'Active Products',   value: stats.totalProducts,                     color: 'bg-indigo-500' },
    { label: 'Total Orders',      value: stats.totalOrders,                       color: 'bg-pink-500' },
    { label: 'Platform Revenue',  value: `$${stats.totalRevenue.toFixed(2)}`,     color: 'bg-emerald-500' },
    { label: 'Commission Earned', value: `$${stats.totalCommission.toFixed(2)}`,  color: 'bg-purple-500' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Platform Overview</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map(card => (
          <div key={card.label} className="bg-white rounded-xl shadow p-5">
            <div className={`w-10 h-10 ${card.color} rounded-lg mb-3`} />
            <p className="text-2xl font-bold">{card.value}</p>
            <p className="text-gray-500 text-sm">{card.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}