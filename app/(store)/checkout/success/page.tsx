import Link from 'next/link'

export default function CheckoutSuccessPage() {
  return (
    <div className="text-center py-20">
      <div className="text-6xl mb-4">🎉</div>
      <h1 className="text-3xl font-bold mb-3">Order Placed!</h1>
      <p className="text-gray-500 mb-8">
        Thank you for your purchase. Vendors have been notified
        and will start processing your order.
      </p>
      <div className="flex gap-4 justify-center">
        <Link href="/account"
          className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold
                     hover:bg-yellow-500 transition">
          View My Orders
        </Link>
        <Link href="/"
          className="border border-gray-300 px-6 py-3 rounded-lg font-bold
                     hover:bg-gray-50 transition">
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}