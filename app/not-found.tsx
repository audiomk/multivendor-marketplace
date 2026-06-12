import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
      <p className="text-xl font-semibold mb-2">Page not found</p>
      <p className="text-gray-500 mb-8">
        The page you're looking for doesn't exist.
      </p>
      <Link href="/"
        className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-bold
                   hover:bg-yellow-500 transition">
        Back to Home
      </Link>
    </div>
  )
}