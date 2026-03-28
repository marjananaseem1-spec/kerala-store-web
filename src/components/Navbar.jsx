import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext'

const navClass = ({ isActive }) =>
  `rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 ${
    isActive
      ? 'bg-forest/10 text-forest'
      : 'text-muted hover:bg-cream-dark hover:text-ink'
  }`

export function Navbar() {
  const { isReady, isAdmin } = useAdminAuth()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function onSearchSubmit(e) {
    e.preventDefault()
    const q = query.trim()
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`)
      setOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-cream-dark/80 bg-cream/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="font-display text-xl font-semibold tracking-tight text-forest transition-colors hover:text-forest-light sm:text-2xl"
          onClick={() => setOpen(false)}
        >
          Kerala Heritage
        </Link>

        <form
          onSubmit={onSearchSubmit}
          className="order-last flex w-full min-w-0 flex-1 basis-full sm:order-none sm:max-w-xs sm:basis-auto lg:max-w-md"
          role="search"
        >
          <label htmlFor="global-search" className="sr-only">
            Search products
          </label>
          <input
            id="global-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dresses & hampers…"
            className="w-full rounded-full border border-cream-dark bg-white px-4 py-2 text-sm text-ink shadow-inner outline-none transition-all placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold/30"
          />
        </form>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-dark text-ink transition-colors hover:bg-cream-dark sm:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          {open ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <nav
          className={`${
            open ? 'flex' : 'hidden'
          } w-full basis-full flex-col gap-1 sm:flex sm:w-auto sm:basis-auto sm:flex-row sm:items-center sm:gap-1`}
        >
          <NavLink to="/" end className={navClass} onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/dresses" className={navClass} onClick={() => setOpen(false)}>
            Kerala Dresses
          </NavLink>
          <NavLink to="/hampers" className={navClass} onClick={() => setOpen(false)}>
            Hampers
          </NavLink>
          <NavLink to="/contact" className={navClass} onClick={() => setOpen(false)}>
            Contact
          </NavLink>
          {isReady && isAdmin ? (
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="rounded-full bg-gold/25 px-3 py-2 text-sm font-semibold text-forest transition-colors hover:bg-gold/40"
            >
              Edit catalog
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
