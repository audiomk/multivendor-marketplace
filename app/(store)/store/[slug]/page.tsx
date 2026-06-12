import { connectDB } from '@/lib/db/mongoose'
import { User } from '@/models/User'
import { Product } from '@/models/Product'
import ProductCard from '@/components/store/ProductCard'
import { notFound } from 'next/navigation'

export default async function VendorStorePage({
  params
}: {
  params: { slug: string }
}) {
  await connectDB()

  const vendor = await User.findOne({
    'vendorProfile.storeSlug': params.slug,
    'vendorProfile.isApproved': true,
  }).lean() as any

  if (!vendor) notFound()

  const products = await Product.find({
    vendorId: vendor._id,
    isActive: true,
  }).lean()

  return (
    <div>
      {/* Store header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white
                      rounded-xl p-8 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center
                          justify-center text-2xl font-bold text-black">
            {vendor.vendorProfile.storeName[0]}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{vendor.vendorProfile.storeName}</h1>
            <p className="text-gray-300 text-sm mt-1">{vendor.vendorProfile.bio}</p>
            <p className="text-gray-400 text-xs mt-1">
              {products.length} product{products.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Products */}
      {products.length === 0 ? (
        <p className="text-gray-400 text-center py-20">
          This store has no products yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(products as any[]).map(p => (
            <ProductCard key={p._id.toString()} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}