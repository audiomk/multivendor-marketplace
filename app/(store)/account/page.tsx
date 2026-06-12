import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { Order } from '@/models/Order'
import Link from 'next/link'

export default async function AccountPage() {
  const session = await getServerSession(authConfig)
  const userId  = (session?.user as any)?.id

  await connectDB()
  const orders = await Order.find({ buyerId: userId })
    .sort({ createdAt: -1 })
    .lean()

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Account</h1>

      {/* Profile */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="font-semibold text-lg mb-3">Profile</h2>
        <p className="text-gray-700"><span className="font-medium">Name:</span> {session?.user?.name}</p>
        <p className="text-gray-700"><span className="font-medium">Email:</span> {session?.user?.email}</p>
        <p className="text-gray-700">
          <span className="font-medium">Role:</span>{' '}
          <span className="capitalize">{(session?.user as any)?.role}</span>
        </p>
        {(session?.user as any)?.role === 'buyer' && (
          <Link href="/become-vendor"
            className="inline-block mt-4 bg-yellow-400 text-black px-4 py-2
                       rounded-lg text-sm font-semibold hover:bg-yellow-500 transition">
            Become a Vendor
          </Link>
        )}
      </div>

      {/* Order history */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold text-lg mb-4">Order History</h2>
        {orders.length === 0 ? (
          <p className="text-gray-400">No orders yet.</p>
        ) : (
          <div className="space-y-4">
            {(orders as any[]).map(order => (
              <div key={order._id.toString()}
                className="border rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-medium font-mono text-sm">
                    #{order._id.toString().slice(-6).toUpperCase()}
                  </p>
                  <p className="font-bold">${order.totalAmount?.toFixed(2)}</p>
                </div>
                <p className="text-gray-500 text-sm">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {order.vendorOrders.map((vo: any, i: number) => (
                    <span key={i}
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        vo.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        vo.status === 'shipped'   ? 'bg-blue-100 text-blue-700'  :
                        vo.status === 'processing'? 'bg-yellow-100 text-yellow-700':
                                                    'bg-gray-100 text-gray-600'
                      }`}>
                      {vo.status}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}