import { Link } from 'react-router-dom'
import { useCatalog } from '../context/CatalogContext'

export function HomePage() {
  const { homeCategories } = useCatalog()

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-cream-dark/40 to-gold-soft/30">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%232d4a3e' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-forest/80">
            Welcome
          </p>
          <h1 className="mt-3 text-center font-display text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Explore Kerala Tradition
            <span className="block text-forest">&amp; Perfect Gift Hampers</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base text-muted sm:text-lg">
            Discover handpicked Kasavu elegance and thoughtfully curated hampers for every celebration —
            mobile-friendly shopping with WhatsApp ordering.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/dresses"
              className="inline-flex rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-forest-light hover:shadow-xl hover:-translate-y-0.5"
            >
              Shop Dresses
            </Link>
            <Link
              to="/hampers"
              className="inline-flex rounded-full border-2 border-forest bg-white/80 px-8 py-3.5 text-sm font-semibold text-forest backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-md"
            >
              Shop Hampers
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 className="text-center font-display text-3xl font-semibold text-ink sm:text-4xl">
          Shop by category
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-muted">
          Choose a collection to browse products, filter by type, and order easily on WhatsApp.
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {homeCategories.map((cat) => (
            <div
              key={cat.slug}
              className="group relative overflow-hidden rounded-3xl border border-cream-dark/80 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={cat.image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-ink">{cat.title}</h3>
                <p className="mt-2 text-muted">{cat.blurb}</p>
                <Link
                  to={cat.to}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold/20 px-6 py-3 text-sm font-semibold text-forest transition-all duration-200 hover:bg-gold/35 hover:gap-3"
                >
                  Explore
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
