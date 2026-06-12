import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { Order } from '@/models/Order'
import OrderStatusSelect from '@/components/vendor/OrderStatusSelect'

export default async function VendorOrdersPage() {
  const session  = await getServerSession(authConfig)
  const vendorId = (session?.user as any)?.id

  await connectDB()
  const orders = await Order.find({ 'vendorOrders.vendorId': vendorId })
    .populate('buyerId', 'name email')
    .sort({ createdAt: -1 })
    .lean()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No orders yet.</p>
      ) : (
        <div className="space-y-4">
          {(orders as any[]).map(order => {
            const vendorOrder = order.vendorOrders.find(
              (vo: any) => vo.vendorId.toString() === vendorId
            )
            if (!vendorOrder) return null

            return (
              <div key={order._id.toString()}
                className="bg-white rounded-xl shadow p-5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold">
                      Order #{order._id.toString().slice(-6).toUpperCase()}
                    </p>
                    <p className="text-sm text-gray-500">
                      Buyer: {order.buyerId?.name} ({order.buyerId?.email})
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">
                      ${vendorOrder.vendorPayout?.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-400">
                      after {vendorOrder.commission?.toFixed(2)} commission
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div className="border-t pt-3 mb-3 space-y-1">
                  {vendorOrder.items.map((item: any, i: number) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span>{item.name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <OrderStatusSelect
                  orderId={order._id.toString()}
                  vendorId={vendorId}
                  currentStatus={vendorOrder.status}
                />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}