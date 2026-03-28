import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CategoryFilter } from '../components/CategoryFilter'
import { ProductCard } from '../components/ProductCard'
import { useCatalog } from '../context/CatalogContext'
import { filterProducts, hamperFilters } from '../data/products'

export function HampersPage() {
  const { products } = useCatalog()
  const [params, setParams] = useSearchParams()
  const filter = params.get('filter') ?? 'all'
  const qFromUrl = params.get('q') ?? ''
  const [searchInput, setSearchInput] = useState(qFromUrl)

  useEffect(() => {
    setSearchInput(qFromUrl)
  }, [qFromUrl])

  const filtered = useMemo(
    () =>
      filterProducts(products, {
        category: 'hampers',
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
        <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Gift Hampers</h1>
        <p className="mt-3 text-muted">
          Wedding, festive, and corporate hampers — pick a type or search below.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Category</p>
          <CategoryFilter options={hamperFilters} value={filter} onChange={setFilter} />
        </div>
        <div className="w-full max-w-md">
          <label htmlFor="hamper-search" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
            Search this section
          </label>
          <input
            id="hamper-search"
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="e.g. wedding, corporate…"
            className="w-full rounded-full border border-cream-dark bg-white px-4 py-2.5 text-sm outline-none transition-all focus:border-gold focus:ring-2 focus:ring-gold/25"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-cream-dark bg-white py-12 text-center text-muted">
          No hampers match your filters. Try &quot;All&quot; or a different search.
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
