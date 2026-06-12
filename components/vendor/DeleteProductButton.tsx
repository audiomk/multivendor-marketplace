'use client'
import { useRouter } from 'next/navigation'

export default function DeleteProductButton({ id }: { id: string }) {
  const router = useRouter()

  const handleDelete = async () => {
    if (!confirm('Remove this product?')) return
    await fetch(`/api/vendor/products/${id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <button onClick={handleDelete} className="text-red-500 hover:underline">
      Delete
    </button>
  )
}