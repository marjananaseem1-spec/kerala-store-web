import { Link, Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Outlet />
      <footer className="mt-auto border-t border-cream-dark bg-cream-dark/40 py-8 text-center text-sm text-muted">
        <p className="font-display text-base font-medium text-ink">Kerala Heritage Boutique</p>
        <p className="mt-1">Traditional dresses & gift hampers — crafted with care.</p>
        <p className="mt-4">
          <Link to="/admin/login" className="text-xs text-muted underline hover:text-forest">
            Staff login
          </Link>
        </p>
      </footer>
    </div>
  )
}
