'use client'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function RegisterPage() {
  const router = useRouter()
  const [form,    setForm]    = useState({ name: '', email: '', password: '', confirm: '' })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:     form.name,
          email:    form.email,
          password: form.password,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      // Auto sign in after register
      await signIn('credentials', {
        email:    form.email,
        password: form.password,
        redirect: false,
      })
      router.push('/')
      router.refresh()
    } catch (err: any) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-1">Create account</h1>
        <p className="text-gray-500 text-sm mb-6">
          Already have an account?{' '}
          <Link href="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>

        {error && (
          <p className="bg-red-50 text-red-600 px-4 py-2 rounded mb-4 text-sm">
            {error}
          </p>
        )}

        <div className="space-y-4">
          {[
            { label: 'Full Name',        key: 'name',     type: 'text',     placeholder: 'John Doe' },
            { label: 'Email',            key: 'email',    type: 'email',    placeholder: 'you@example.com' },
            { label: 'Password',         key: 'password', type: 'password', placeholder: '••••••••' },
            { label: 'Confirm Password', key: 'confirm',  type: 'password', placeholder: '••••••••' },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-medium mb-1">{label}</label>
              <input
                type={type}
                value={(form as any)[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 outline-none
                           focus:ring-2 focus:ring-yellow-400"
                placeholder={placeholder}
              />
            </div>
          ))}

          <button
            onClick={handleSubmit}
            disabled={loading || !form.name || !form.email || !form.password}
            className="w-full bg-yellow-400 text-black py-3 rounded-lg font-bold
                       hover:bg-yellow-500 transition disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  )
}