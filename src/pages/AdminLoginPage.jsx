import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext'

export function AdminLoginPage() {
  const { login, isReady, isAdmin } = useAdminAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/admin'

  if (isReady && isAdmin) {
    return <Navigate to={from} replace />
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setPending(true)
    try {
      await login(password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err?.message || 'Login failed')
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <h1 className="font-display text-3xl font-semibold text-ink">Staff login</h1>
      <p className="mt-2 text-sm text-muted">
        Sign in to edit category and product images from the browser. Password is set in{' '}
        <code className="rounded bg-cream-dark px-1">server/.env</code> as{' '}
        <code className="rounded bg-cream-dark px-1">ADMIN_PASSWORD</code>.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-2xl border border-cream-dark bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="admin-password" className="block text-sm font-medium text-ink">
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-xl border border-cream-dark px-3 py-2.5 text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/25"
            required
          />
        </div>
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-forest py-3 text-sm font-semibold text-white transition hover:bg-forest-light disabled:opacity-60"
        >
          {pending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
      <Link to="/" className="mt-6 text-center text-sm text-forest underline hover:text-forest-light">
        ← Back to shop
      </Link>
    </main>
  )
}
