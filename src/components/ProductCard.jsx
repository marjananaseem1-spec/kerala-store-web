import { Link } from 'react-router-dom'

/**
 * @param {{ product: import('../data/products.js').Product }} props
 */
export function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream-dark/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg">
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden bg-cream-dark"
      >
        <img
          src={product.image}
          alt=""
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium capitalize text-forest shadow-sm backdrop-blur-sm">
          {product.category === 'dresses' ? 'Dress' : 'Hamper'}
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-forest">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="text-lg font-semibold text-gold">₹{product.price.toLocaleString('en-IN')}</p>
        <p className="flex-1 text-sm leading-relaxed text-muted">{product.shortDescription}</p>
        <Link
          to={`/product/${product.slug}`}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-forest-light hover:shadow-md active:scale-[0.98]"
        >
          View Details
        </Link>
      </div>
    </article>
  )
}
