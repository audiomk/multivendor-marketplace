import Link from 'next/link'
import ProductCard from '@/components/store/ProductCard'
import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Toys']

async function getFeaturedProducts() {
  await connectDB()
  return Product.find({ isActive: true })
    .populate('vendorId', 'vendorProfile')
    .limit(8)
    .lean()
}

export default async function HomePage() {
  const products = await getFeaturedProducts()

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white
                      rounded-xl p-10 mb-8 text-center">
        <h1 className="text-4xl font-bold mb-3">Welcome to MarketHub</h1>
        <p className="text-gray-300 mb-6">Thousands of vendors. Millions of products.</p>
        <Link href="/search"
          className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold text-lg">
          Shop Now
        </Link>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-10">
        {CATEGORIES.map(cat => (
          <Link key={cat} href={`/search?category=${cat}`}
            className="bg-white rounded-lg p-3 text-center text-sm font-medium
                       shadow hover:shadow-md hover:text-yellow-600 transition">
            {cat}
          </Link>
        ))}
      </div>

      {/* Featured products */}
      <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(products as any[]).map(product => (
          <ProductCard key={product._id.toString()} product={product} />
        ))}
      </div>
    </div>
  )
}