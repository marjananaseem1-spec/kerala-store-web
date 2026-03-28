import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { useCatalog } from '../context/CatalogContext'
import { filterProducts } from '../data/products'

const scopeOptions = [
  { key: 'all', label: 'All' },
  { key: 'dresses', label: 'Kerala Dresses' },
  { key: 'hampers', label: 'Gift Hampers' },
]

export function SearchPage() {
  const { products } = useCatalog()
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const [scope, setScope] = useState('all')

  const filtered = useMemo(() => {
    const category = scope === 'all' ? undefined : scope
    return filterProducts(products, { category, subCategory: 'all', search: q })
  }, [q, scope])

  return (
    <main className="mx-auto max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl font-semibold text-ink">Search results</h1>
      <p className="mt-2 text-muted">
        {q ? (
          <>
            Showing matches for <span className="font-medium text-ink">&quot;{q}&quot;</span>
          </>
        ) : (
          'Enter a term in the header search to find products.'
        )}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <span className="w-full text-xs font-semibold uppercase tracking-wider text-muted sm:w-auto sm:py-2">
          Category scope
        </span>
        {scopeOptions.map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => setScope(opt.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
              scope === opt.key
                ? 'bg-rose/90 text-white shadow'
                : 'bg-white text-ink ring-1 ring-cream-dark hover:bg-cream-dark'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {!q ? (
        <p className="mt-12 text-center text-muted">Use the search bar above to get started.</p>
      ) : filtered.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-cream-dark bg-white py-12 text-center text-muted">
          No products found. Try another keyword or broaden the category scope.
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
