import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { Order } from '@/models/Order'
import { Product } from '@/models/Product'

async function getVendorStats(vendorId: string) {
  await connectDB()

  const [products, orders] = await Promise.all([
    Product.countDocuments({ vendorId, isActive: true }),
    Order.find({ 'vendorOrders.vendorId': vendorId }).lean(),
  ])

  let totalRevenue  = 0
  let totalOrders   = 0
  let pendingOrders = 0

  for (const order of orders) {
    for (const vo of (order as any).vendorOrders) {
      if (vo.vendorId.toString() === vendorId) {
        totalRevenue += vo.vendorPayout || 0
        totalOrders++
        if (vo.status === 'pending') pendingOrders++
      }
    }
  }

  return { products, totalRevenue, totalOrders, pendingOrders }
}

export default async function VendorDashboard() {
  const session = await getServerSession(authConfig)
  const vendorId = (session?.user as any)?.id
  const stats = await getVendorStats(vendorId)

  const cards = [
    { label: 'Active Products', value: stats.products,                  color: 'bg-blue-500' },
    { label: 'Total Orders',    value: stats.totalOrders,               color: 'bg-green-500' },
    { label: 'Pending Orders',  value: stats.pendingOrders,             color: 'bg-yellow-500' },
    { label: 'Total Earnings',  value: `$${stats.totalRevenue.toFixed(2)}`, color: 'bg-purple-500' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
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