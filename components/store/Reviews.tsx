'use client'
import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { Star } from 'lucide-react'

function StarRating({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n}
          size={18}
          className={`${n <= value ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
                      ${onChange ? 'cursor-pointer hover:text-yellow-400' : ''}`}
          onClick={() => onChange?.(n)}
        />
      ))}
    </div>
  )
}

export default function Reviews({ slug }: { slug: string }) {
  const { data: session } = useSession()
  const [reviews,  setReviews]  = useState<any[]>([])
  const [rating,   setRating]   = useState(5)
  const [comment,  setComment]  = useState('')
  const [loading,  setLoading]  = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const fetchReviews = () =>
    fetch(`/api/products/${slug}/reviews`)
      .then(r => r.json())
      .then(setReviews)

  useEffect(() => { fetchReviews() }, [slug])

  const handleSubmit = async () => {
    setLoading(true)
    await fetch(`/api/products/${slug}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating, comment }),
    })
    setSubmitted(true)
    setLoading(false)
    setComment('')
    setRating(5)
    fetchReviews()
  }

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold mb-4">
        Customer Reviews ({reviews.length})
      </h2>

      {/* Write a review */}
      {session && !submitted && (
        <div className="bg-gray-50 rounded-xl p-5 mb-6">
          <h3 className="font-semibold mb-3">Write a Review</h3>
          <div className="mb-3">
            <p className="text-sm text-gray-600 mb-1">Your Rating</p>
            <StarRating value={rating} onChange={setRating} />
          </div>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Share your experience..."
            rows={3}
            className="w-full border rounded-lg px-4 py-2 outline-none
                       focus:ring-2 focus:ring-yellow-400 text-sm"
          />
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-3 bg-yellow-400 text-black px-6 py-2 rounded-lg
                       font-semibold text-sm hover:bg-yellow-500 transition
                       disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Review'}
          </button>
        </div>
      )}

      {submitted && (
        <p className="bg-green-50 text-green-700 px-4 py-3 rounded-lg mb-6 text-sm">
          ✓ Thank you for your review!
        </p>
      )}

      {/* Review list */}
      {reviews.length === 0 ? (
        <p className="text-gray-400">No reviews yet. Be the first!</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((r: any) => (
            <div key={r._id} className="bg-white rounded-xl shadow p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-medium text-sm">{r.buyerId?.name}</p>
                  <StarRating value={r.rating} />
                </div>
                <p className="text-gray-400 text-xs">
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
              </div>
              {r.comment && (
                <p className="text-gray-600 text-sm mt-1">{r.comment}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}