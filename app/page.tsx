<<<<<<< HEAD
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { getAllMarketplaceProducts } from "@/actions/vendorActions";
import { SearchX, SlidersHorizontal, Grid } from "lucide-react";

// Server Components are async by default
export default async function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  // Fetch data directly on the server
  const res = await getAllMarketplaceProducts();
  const allProducts = res.success ? res.products : [];
  
  const searchQuery = (searchParams.search as string) || "";
  
  // Filter and sort logic happens server-side before rendering
  const filteredProducts = allProducts.filter((p: any) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.vendor?.storeName && p.vendor.storeName.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <main className="min-h-screen bg-[#eaeded]">
      <Header />

      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-sm p-6 text-white mb-6 shadow-sm border border-slate-700">
          <h2 className="text-xl font-bold mb-1">Welcome to the Next-Gen Multi-Vendor Feed</h2>
          <p className="text-xs text-slate-300">Discover and acquire items distributed instantly by global merchant storefront channels.</p>
        </div>

        <div className="bg-white p-3 rounded-sm border border-gray-300 shadow-sm flex items-center justify-between mb-6 text-xs text-black">
          <div className="flex items-center gap-2 font-medium text-gray-700">
            <SlidersHorizontal size={14} className="text-gray-500" />
            <span>Showing {filteredProducts.length} results</span>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-gray-300 rounded-sm p-12 text-center max-w-md mx-auto my-8 shadow-sm">
            <SearchX size={44} className="text-gray-300 mx-auto mb-3" />
            <h3 className="font-bold text-base text-gray-950 mb-1">No matching results</h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto">Check your spelling or clear your current query filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-12">
            {filteredProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
=======
// import Link from 'next/link'
// import Image from 'next/image'
// import ProductCard from '@/components/store/ProductCard'
// import { connectDB } from '@/lib/db/mongoose'
// import { Product } from '@/models/Product'

// const CATEGORIES = [
//   { name: 'Electronics',  emoji: '💻' },
//   { name: 'Clothing',     emoji: '👕' },
//   { name: 'Beauty',       emoji: '💄' },
//   { name: 'Home',         emoji: '🏠' },
//   { name: 'Groceries',    emoji: '🍎' },
//   { name: 'Sports',       emoji: '⚽' },
// ]

// // Fetch separate, highly-targeted row segments concurrently
// async function getHomepageData() {
//   await connectDB()
  
//   const [deals, electronics, clothing] = await Promise.all([
//     // Row 1: High rating items simulating "Today's Deals"
//     Product.find({ isActive: true, rating: { $gte: 4.2 } })
//       .populate('vendorId', 'vendorProfile')
//       .limit(6)
//       .lean(),
      
//     // Row 2: Category Filtered
//     Product.find({ isActive: true, category: 'Electronics' })
//       .populate('vendorId', 'vendorProfile')
//       .limit(6)
//       .lean(),
      
//     // Row 3: Category Filtered
//     Product.find({ isActive: true, category: 'Clothing' })
//       .populate('vendorId', 'vendorProfile')
//       .limit(6)
//       .lean()
//   ])

//   return { deals, electronics, clothing }
// }

// export default async function HomePage() {
//   const { deals, electronics, clothing } = await getHomepageData()

//   // Helper row renderer to enforce horizontal carousel scroll layouts
//   const renderProductRow = (title: string, items: any[], viewAllLink: string) => (
//     <div className="mb-10">
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">{title}</h2>
//         <Link href={viewAllLink} className="text-blue-600 hover:underline text-sm font-semibold">
//           See all deals →
//         </Link>
//       </div>
      
//       {items.length === 0 ? (
//         <div className="bg-gray-50 border border-dashed rounded-xl p-6 text-center text-gray-400 text-sm">
//           No products listed in this section yet.
//         </div>
//       ) : (
//         /* Horizontal Carousel Wrapper */
//         <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x scroll-smooth">
//           {items.map(product => (
//             <div key={product._id.toString()} className="w-44 md:w-56 shrink-0 snap-start">
//               <ProductCard product={product} />
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )

//   return (
//     <div className="max-w-7xl mx-auto px-4 py-4">

//       {/* Hero Banner Section */}
//       <div className="relative bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900
//                       rounded-xl overflow-hidden mb-8 h-64 md:h-80
//                       flex items-center justify-start px-6 md:px-12 shadow-lg">
//         <div className="z-10 max-w-md">
//           <span className="bg-yellow-400 text-black text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
//             Indaba Cart Grand Launch
//           </span>
//           <h1 className="text-2xl md:text-4xl font-extrabold text-white mt-3 mb-2 leading-tight">
//             Shop Everything.<br />From Everyone.
//           </h1>
//           <p className="text-gray-300 mb-6 text-xs md:text-sm max-w-sm">
//             Discover verified regional vendors processing transactions with direct escrow security protection.
//           </p>
//           <Link href="/search"
//             className="bg-yellow-400 hover:bg-yellow-500 text-black shadow-md
//                        font-bold px-6 py-2.5 rounded-lg text-sm transition-all duration-200 inline-block">
//             Explore All Departments
//           </Link>
//         </div>
//         {/* Subtle decorative mesh overlay */}
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent pointer-events-none" />
//       </div>

//       {/* Grid Quick-Navigation Cards */}
//       <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-10">
//         {CATEGORIES.map(cat => (
//           <Link key={cat.name} href={`/search?category=${cat.name}`}
//             className="bg-white border border-gray-100 rounded-xl p-4 text-center shadow-sm
//                        hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
//             <div className="text-3xl mb-1.5 group-hover:scale-110 transition-transform">{cat.emoji}</div>
//             <p className="text-xs font-bold text-gray-700 truncate">{cat.name}</p>
//           </Link>
//         ))}
//       </div>

//       {/* Dynamic Content Rows */}
//       {renderProductRow("🔥 Today's Top Deals", deals, "/search?sort=rating")}
      
//       {/* Dynamic Promo Split Banners */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
//         <Link href="/search?category=Electronics"
//           className="bg-gradient-to-br from-purple-900 to-indigo-950 text-white rounded-xl p-6 
//                      flex items-center justify-between hover:opacity-95 shadow-sm transition group">
//           <div>
//             <span className="text-xs font-bold tracking-widest text-purple-300 uppercase">Upgrade Setup</span>
//             <p className="font-extrabold text-xl mt-1">Tech & Workspace Essentials</p>
//             <p className="text-xs text-gray-300 mt-1">Sourced from top regional distributors</p>
//           </div>
//           <span className="text-4xl group-hover:rotate-6 transition-transform">⚡</span>
//         </Link>

//         <Link href="/become-vendor"
//           className="bg-gradient-to-br from-emerald-800 to-teal-950 text-white rounded-xl p-6 
//                      flex items-center justify-between hover:opacity-95 shadow-sm transition group">
//           <div>
//             <span className="text-xs font-bold tracking-widest text-emerald-300 uppercase">Grow Revenue</span>
//             <p className="font-extrabold text-xl mt-1">Open Your Vendor Storefront</p>
//             <p className="text-xs text-gray-300 mt-1">0% registration cost setup infrastructure</p>
//           </div>
//           <span className="text-4xl group-hover:scale-110 transition-transform">🏪</span>
//         </Link>
//       </div>

//       {renderProductRow("💻 Featured Electronics", electronics, "/search?category=Electronics")}
//       {renderProductRow("👕 Fashion & Apparel Essentials", clothing, "/search?category=Clothing")}

//       {/* Global Bottom Vendor CTA Footer */}
//       <div className="bg-slate-900 text-white rounded-xl p-8 text-center mb-6 shadow-inner relative overflow-hidden">
//         <div className="relative z-10">
//           <h2 className="text-2xl font-black mb-2">Build Your Commerce Footprint</h2>
//           <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
//             List catalogs, set multi-tier wholesale bulk profiles, and tap into central automated logistics networks.
//           </p>
//           <Link href="/become-vendor"
//             className="bg-yellow-400 text-black font-extrabold px-8 py-3
//                        rounded-lg text-sm hover:bg-yellow-500 shadow-md transition-colors">
//             Get Started As Vendor
//           </Link>
//         </div>
//         <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
//       </div>
//     </div>
//   )
// }

import BrowsingHistoryList from '@/components/shared/browsing-history-list'
import { HomeCard } from '@/components/shared/home/home-card'
import { HomeCarousel } from '@/components/shared/home/home-carousel'
import ProductSlider from '@/components/shared/product/product-slider'
import { Card, CardContent } from '@/components/ui/card'

import {
  getProductsForCard,
  getProductsByTag,
  getAllCategories,
} from '@/lib/actions/product.actions'
import { getSetting } from '@/lib/actions/setting.actions'
import { toSlug } from '@/lib/utils'
import { getTranslations } from 'next-intl/server'

export default async function HomePage() {
  const t = await getTranslations('Home')
  const { carousels } = await getSetting()
  const todaysDeals = await getProductsByTag({ tag: 'todays-deal' })
  const bestSellingProducts = await getProductsByTag({ tag: 'best-seller' })

  const categories = (await getAllCategories()).slice(0, 4)
  const newArrivals = await getProductsForCard({
    tag: 'new-arrival',
  })
  const featureds = await getProductsForCard({
    tag: 'featured',
  })
  const bestSellers = await getProductsForCard({
    tag: 'best-seller',
  })
  const cards = [
    {
      title: t('Categories to explore'),
      link: {
        text: t('See More'),
        href: '/search',
      },
      items: categories.map((category) => ({
        name: category,
        image: `/images/${toSlug(category)}.jpg`,
        href: `/search?category=${category}`,
      })),
    },
    {
      title: t('Explore New Arrivals'),
      items: newArrivals,
      link: {
        text: t('View All'),
        href: '/search?tag=new-arrival',
      },
    },
    {
      title: t('Discover Best Sellers'),
      items: bestSellers,
      link: {
        text: t('View All'),
        href: '/search?tag=new-arrival',
      },
    },
    {
      title: t('Featured Products'),
      items: featureds,
      link: {
        text: t('Shop Now'),
        href: '/search?tag=new-arrival',
      },
    },
  ]

  return (
    <>
      <HomeCarousel items={carousels} />
      <div className='md:p-4 md:space-y-4 bg-border'>
        <HomeCard cards={cards} />
        <Card className='w-full rounded-none'>
          <CardContent className='p-4 items-center gap-3'>
            <ProductSlider title={t("Today's Deals")} products={todaysDeals} />
          </CardContent>
        </Card>
        <Card className='w-full rounded-none'>
          <CardContent className='p-4 items-center gap-3'>
            <ProductSlider
              title={t('Best Selling Products')}
              products={bestSellingProducts}
              hideDetails
            />
          </CardContent>
        </Card>
      </div>

      <div className='p-4 bg-background'>
        <BrowsingHistoryList />
      </div>
    </>
  )
>>>>>>> ca6f651 (Initial commit)
}