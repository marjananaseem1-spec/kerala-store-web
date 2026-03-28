import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CategoryFilter } from '../components/CategoryFilter'
import { ProductCard } from '../components/ProductCard'
import { useCatalog } from '../context/CatalogContext'
import { dressFilters, filterProducts } from '../data/products'

export function DressesPage() {
  const { products } = useCatalog()
  const [params, setParams] = useSearchParams()
  const qFromUrl = params.get('q') ?? ''
  const filter = params.get('filter') ?? 'all'
  const [searchInput, setSearchInput] = useState(qFromUrl)

  useEffect(() => {
    setSearchInput(qFromUrl)
  }, [qFromUrl])

  const filtered = useMemo(
    () =>
      filterProducts(products, {
        category: 'dresses',
        subCategory: filter,
        search: searchInput,
      }),
    [filter, searchInput],
  )

  function setFilter(key) {
    const next = new URLSearchParams(params)
    if (key === 'all') next.delete('filter')
    else next.set('filter', key)
    setParams(next, { replace: true })
  }

  return (
    <main className="mx-auto max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
          Traditional Kerala Dresses
        </h1>
        <p className="mt-3 text-muted">
          Kasavu sarees, set mundu, and bridal pieces — filter by style or search by name.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Category</p>
          <CategoryFilter options={dressFilters} value={filter} onChange={setFilter} />
        </div>
        <div className="w-full max-w-md">
          <label htmlFor="dress-search" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
            Search this section
          </label>
          <input
            id="dress-search"
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="e.g. kasavu, bridal…"
            className="w-full rounded-full border border-cream-dark bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-cream-dark bg-white py-12 text-center text-muted">
          No dresses match your filters. Try clearing search or choosing &quot;All&quot;.
        </p>
      ) : (
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
