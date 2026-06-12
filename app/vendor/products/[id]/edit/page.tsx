import { connectDB } from '@/lib/db/mongoose'
import { Product } from '@/models/Product'
import ProductForm from '@/components/vendor/ProductForm'

export default async function EditProductPage({ params }: { params: { id: string } }) {
  await connectDB()
  const product = await Product.findById(params.id).lean()
  return <ProductForm product={JSON.parse(JSON.stringify(product))} />
}