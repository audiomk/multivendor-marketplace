import { connectDB } from '../lib/db/mongoose'
import { User } from '../models/User'
import { Product } from '../models/Product'

async function seed() {
  await connectDB()

  // 1. Find or create a seed vendor
  let vendor = await User.findOne({ email: 'vendor@seed.com' })
  if (!vendor) {
    vendor = await User.create({
      name:  'Seed Vendor',
      email: 'vendor@seed.com',
      password: 'password123',
      role: 'vendor',
      vendorProfile: {
        storeName:  'MarketHub Store',
        storeSlug:  'markethub-store',
        bio:        'Official seed store',
        isApproved: true,
        commission: 10,
      },
    })
    console.log('✅ Vendor created')
  }

  // 2. Fetch from Fake Store API
  const res      = await fetch('https://fakestoreapi.com/products')
  const items    = await res.json()

  // 3. Map categories
  const catMap: Record<string, string> = {
    "electronics":        "Electronics",
    "jewelery":           "Clothing",
    "men's clothing":     "Clothing",
    "women's clothing":   "Clothing",
  }

  // 4. Insert products
  for (const item of items) {
    const slug = item.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .slice(0, 60)

    const existing = await Product.findOne({ slug })
    if (existing) continue

    await Product.create({
      vendorId:    vendor._id,
      name:        item.title,
      slug:        slug + '-' + item.id,
      description: item.description,
      price:       item.price,
      images:      [item.image],
      category:    catMap[item.category] || 'Home',
      stock:       Math.floor(Math.random() * 50) + 5,
      rating:      item.rating.rate,
      numReviews:  item.rating.count,
      isActive:    true,
    })
    console.log(`✅ ${item.title.slice(0, 40)}...`)
  }

  console.log('\n🎉 Seeding complete!')
  process.exit(0)
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})