import { connectDB } from '@/lib/db/mongoose'
import { Order } from '@/models/Order'

export default async function AdminOrdersPage() {
  await connectDB()
  const orders = await Order.find()
    .populate('buyerId', 'name email')
    .sort({ createdAt: -1 })
    .lean()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Orders</h1>
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Order ID</th>
              <th className="px-4 py-3 text-left">Buyer</th>
              <th className="px-4 py-3 text-left">Vendors</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Commission</th>
              <th className="px-4 py-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {(orders as any[]).map(order => {
              const totalCommission = order.vendorOrders.reduce(
                (sum: number, vo: any) => sum + (vo.commission || 0), 0
              )
              return (
                <tr key={order._id.toString()} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">
                    #{order._id.toString().slice(-6).toUpperCase()}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{order.buyerId?.name}</p>
                    <p className="text-gray-400 text-xs">{order.buyerId?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {order.vendorOrders.length} vendor{order.vendorOrders.length !== 1 ? 's' : ''}
                  </td>
                  <td className="px-4 py-3 font-bold">
                    ${order.totalAmount?.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-purple-600 font-medium">
                    ${totalCommission.toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}