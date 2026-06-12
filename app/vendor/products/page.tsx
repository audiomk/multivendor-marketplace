import { getServerSession } from 'next-auth'
import { authConfig } from '@/lib/auth/config'
import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'
import Link from 'next/link'
import DeleteProductButton from '@/components/vendor/DeleteProductButton'

export default async function VendorProductsPage() {
  const session  = await getServerSession(authConfig)
  const vendorId = (session?.user as any)?.id

  await connectDB()
  const products = await Product.find({ vendorId }).lean()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Products</h1>
        <Link href="/vendor/products/new"
          className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold">
          + Add Product
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="text-gray-400 text-center py-20">
          No products yet. Add your first one!
        </p>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Price</th>
                <th className="px-4 py-3 text-left">Stock</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {(products as any[]).map(p => (
                <tr key={p._id.toString()} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">${p.price.toFixed(2)}</td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      p.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {p.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 flex gap-2">
                    <Link href={`/vendor/products/${p._id}/edit`}
                      className="text-blue-600 hover:underline">
                      Edit
                    </Link>
                    <DeleteProductButton id={p._id.toString()} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}