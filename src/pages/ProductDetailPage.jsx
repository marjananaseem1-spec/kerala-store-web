import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCatalog } from '../context/CatalogContext'
import { buildOrderMessage, getWhatsAppOrderUrl } from '../utils/whatsapp'

export function ProductDetailPage() {
  const { slug } = useParams()
  const { getProductBySlug } = useCatalog()
  const product = slug ? getProductBySlug(slug) : undefined
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl flex-1 px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl text-ink">Product not found</h1>
        <Link to="/" className="mt-6 inline-block text-forest underline hover:text-forest-light">
          Back to home
        </Link>
      </main>
    )
  }

  const waUrl = getWhatsAppOrderUrl(
    buildOrderMessage({
      name: product.name,
      price: product.price,
      slug: product.slug,
      quantity: qty,
    }),
  )

  const backTo = product.category === 'dresses' ? '/dresses' : '/hampers'

  return (
    <main className="mx-auto max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to={backTo}
        className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-forest"
      >
        ← Back to {product.category === 'dresses' ? 'dresses' : 'hampers'}
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="overflow-hidden rounded-3xl border border-cream-dark/80 bg-white shadow-lg">
          <img
            src={product.image}
            alt=""
            className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:min-h-[480px]"
          />
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wider text-gold">
            {product.category === 'dresses' ? 'Traditional dress' : 'Gift hamper'}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ink sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-3xl font-semibold text-forest">₹{product.price.toLocaleString('en-IN')}</p>
          <p className="mt-6 leading-relaxed text-muted">{product.description}</p>

          <div className="mt-8 rounded-2xl bg-cream-dark/50 p-5">
            <p className="text-sm font-semibold text-ink">Quantity</p>
            <div className="mt-3 flex items-center gap-3">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-dark bg-white text-lg font-medium transition-colors hover:bg-cream-dark"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
              >
                −
              </button>
              <span className="min-w-[2rem] text-center text-lg font-semibold">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-dark bg-white text-lg font-medium transition-colors hover:bg-cream-dark"
                onClick={() => setQty((n) => n + 1)}
              >
                +
              </button>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:brightness-110 hover:shadow-xl"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Order Now via WhatsApp
          </a>
          <p className="mt-3 text-center text-xs text-muted sm:text-left">
            Opens WhatsApp with a pre-filled message. Replace the default number in{' '}
            <code className="rounded bg-cream-dark px-1">.env</code> with yours.
          </p>
        </div>
      </div>
    </main>
  )
}
