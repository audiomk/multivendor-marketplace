import Link from 'next/link'
import ProductCard from '@/components/store/ProductCard'
import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'

// Typescript interface for the page props matching Next.js async requirements
interface PageProps {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>
}

export default async function SearchPage({ searchParams }: PageProps) {
  await connectDB()

  // Await the searchParams promise safely
  const resolvedParams = await searchParams
  const query = resolvedParams.q || ''
  const category = resolvedParams.category || ''
  const page = parseInt(resolvedParams.page || '1', 10)
  const limit = 12

  const filter: any = { isActive: true }
  if (query) filter.name = { $regex: query, $options: 'i' }
  if (category) filter.category = category

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('vendorId', 'vendorProfile')
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ])

  const pages = Math.ceil(total / limit)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">
        {query ? `Results for "${query}"` : category || 'All Products'}
      </h1>
      <p className="text-gray-500 mb-6">{total} products found</p>

      {products.length === 0 ? (
        <p className="text-gray-400 text-center py-20">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(products as any[]).map((p) => (
            <ProductCard key={p._id.toString()} product={p} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={`/search?q=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}&page=${n}`}
              className={`px-4 py-2 rounded transition-colors ${
                n === page
                  ? 'bg-yellow-400 text-black font-bold'
                  : 'bg-white border text-gray-700 hover:bg-gray-50'
              }`}
            >
              {n}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}