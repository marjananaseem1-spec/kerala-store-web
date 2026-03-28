import { useLocation } from 'react-router-dom'
import { useCatalog } from '../context/CatalogContext'
import App from '../App.jsx'

export function CatalogGate() {
  const location = useLocation()
  const isAdminPath = location.pathname.startsWith('/admin')
  const { status, error, reload } = useCatalog()

  if (isAdminPath) {
    return <App />
  }

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
        <div
          className="h-10 w-10 animate-spin rounded-full border-2 border-forest border-t-transparent"
          aria-hidden
        />
        <p className="mt-4 font-medium text-ink">Loading catalog…</p>
        <p className="mt-1 max-w-sm text-sm text-muted">Fetching products from the database.</p>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
        <p className="font-display text-2xl font-semibold text-ink">Could not load data</p>
        <p className="mt-2 max-w-md text-sm text-muted">{error}</p>
        <p className="mt-4 max-w-lg text-left text-sm text-muted">
          <strong className="text-ink">Start the API</strong> in a terminal:
          <code className="mt-2 block rounded-lg bg-cream-dark p-3 text-ink">
            cd server
            <br />
            npm install
            <br />
            npm run db:push
            <br />
            npm run db:seed
            <br />
            npm run dev
          </code>
          Then run the site with <code className="rounded bg-cream-dark px-1">npm run dev:all</code> from the
          project root, or keep API on port 4000 and use <code className="rounded bg-cream-dark px-1">npm start</code>{' '}
          for the frontend (Vite proxies <code className="rounded bg-cream-dark px-1">/api</code>).
        </p>
        <button
          type="button"
          onClick={() => reload()}
          className="mt-6 rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-forest-light"
        >
          Retry
        </button>
      </div>
    )
  }

  return <App />
}
