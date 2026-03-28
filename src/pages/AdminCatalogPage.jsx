import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { adminFetch } from '../api/adminApi'
import { useAdminAuth } from '../context/AdminAuthContext'
import { useCatalog } from '../context/CatalogContext'

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</label>
      <div className="mt-1">{children}</div>
    </div>
  )
}

export function AdminCatalogPage() {
  const navigate = useNavigate()
  const { logout } = useAdminAuth()
  const { reload: reloadCatalog } = useCatalog()
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loadError, setLoadError] = useState('')
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState(null)
  const [message, setMessage] = useState('')
  const [newProduct, setNewProduct] = useState({
    categoryId: '',
    slug: '',
    name: '',
    price: '',
    shortDescription: '',
    description: '',
    image: '',
    subCategory: '',
    sortOrder: '0',
  })

  const load = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      const res = await adminFetch('/api/admin/catalog')
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || res.statusText)
      }
      const data = await res.json()
      setCategories(data.categories || [])
      setProducts(data.products || [])
      const firstCat = data.categories?.[0]?.id
      if (firstCat) {
        setNewProduct((prev) => (prev.categoryId ? prev : { ...prev, categoryId: firstCat }))
      }
    } catch (e) {
      setLoadError(e?.message || 'Could not load catalog')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function saveCategory(cat) {
    setSavingId(`c-${cat.id}`)
    setMessage('')
    try {
      const res = await adminFetch(`/api/admin/categories/${cat.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: cat.name,
          blurb: cat.blurb,
          cardImage: cat.cardImage,
          sortOrder: cat.sortOrder,
        }),
      })
      const d = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(d.error || 'Save failed')
      setMessage('Category saved.')
      await reloadCatalog()
      await load()
    } catch (e) {
      setMessage(e?.message || 'Save failed')
    } finally {
      setSavingId(null)
    }
  }

  async function addProduct() {
    setSavingId('new-product')
    setMessage('')
    const categoryId = newProduct.categoryId || categories[0]?.id
    if (!categoryId) {
      setMessage('No category available.')
      setSavingId(null)
      return
    }
    try {
      const res = await adminFetch('/api/admin/products', {
        method: 'POST',
        body: JSON.stringify({
          categoryId,
          slug: newProduct.slug.trim(),
          name: newProduct.name.trim(),
          price: Number(newProduct.price),
          shortDescription: newProduct.shortDescription,
          description: newProduct.description,
          image: newProduct.image.trim(),
          subCategory: newProduct.subCategory.trim(),
          sortOrder: Number(newProduct.sortOrder) || 0,
        }),
      })
      const d = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(d.error || 'Could not add product')
      setMessage('Product added. It appears on the shop after refresh.')
      setNewProduct({
        categoryId,
        slug: '',
        name: '',
        price: '',
        shortDescription: '',
        description: '',
        image: '',
        subCategory: '',
        sortOrder: '0',
      })
      await reloadCatalog()
      await load()
    } catch (e) {
      setMessage(e?.message || 'Could not add product')
    } finally {
      setSavingId(null)
    }
  }

  async function deleteProduct(p) {
    if (!window.confirm(`Remove “${p.name}” from the catalog? This cannot be undone.`)) return
    setSavingId(`del-${p.id}`)
    setMessage('')
    try {
      const res = await adminFetch(`/api/admin/products/${p.id}`, { method: 'DELETE' })
      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error(d.error || 'Delete failed')
      }
      setMessage('Product removed.')
      await reloadCatalog()
      await load()
    } catch (e) {
      setMessage(e?.message || 'Delete failed')
    } finally {
      setSavingId(null)
    }
  }

  async function saveProduct(p) {
    setSavingId(`p-${p.id}`)
    setMessage('')
    try {
      const res = await adminFetch(`/api/admin/products/${p.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: p.name,
          price: p.price,
          shortDescription: p.shortDescription,
          description: p.description,
          image: p.image,
          subCategory: p.subCategory,
          sortOrder: p.sortOrder,
        }),
      })
      const d = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(d.error || 'Save failed')
      setMessage('Product saved.')
      await reloadCatalog()
      await load()
    } catch (e) {
      setMessage(e?.message || 'Save failed')
    } finally {
      setSavingId(null)
    }
  }

  function updateCategory(id, patch) {
    setCategories((list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)))
  }

  function updateProduct(id, patch) {
    setProducts((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-muted">Loading editor…</p>
      </main>
    )
  }

  if (loadError) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-red-700">{loadError}</p>
        <button
          type="button"
          onClick={() => load()}
          className="mt-4 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white"
        >
          Retry
        </button>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Edit catalog</h1>
          <p className="mt-1 text-sm text-muted">
            Edit existing items, or <strong className="font-medium text-ink">add a new product</strong> with its own image
            URL. Each product is one main photo; add multiple products for more pictures on the site. Refresh the shop
            after changes.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/"
            className="rounded-full border border-cream-dark px-4 py-2 text-sm font-medium text-ink hover:bg-cream-dark"
          >
            View shop
          </Link>
          <button
            type="button"
            onClick={() => {
              logout()
              navigate('/admin/login')
            }}
            className="rounded-full bg-cream-dark px-4 py-2 text-sm font-medium text-ink hover:bg-cream-dark/80"
          >
            Log out
          </button>
        </div>
      </div>

      {message ? (
        <p className={`mt-4 rounded-xl px-4 py-2 text-sm ${message.includes('fail') ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'}`}>
          {message}
        </p>
      ) : null}

      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-ink">Homepage categories</h2>
        <p className="mt-1 text-sm text-muted">
          <code className="rounded bg-cream-dark px-1">cardImage</code> is the big photo on the home page cards.
        </p>
        <ul className="mt-6 space-y-8">
          {categories.map((c) => (
            <li key={c.id} className="rounded-2xl border border-cream-dark bg-white p-5 shadow-sm">
              <p className="text-xs text-muted">
                id: {c.id} · slug: <strong className="text-ink">{c.slug}</strong> · {c._count?.products ?? 0} products
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    value={c.name}
                    onChange={(e) => updateCategory(c.id, { name: e.target.value })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
                  />
                </Field>
                <Field label="Sort order">
                  <input
                    type="number"
                    value={c.sortOrder}
                    onChange={(e) => updateCategory(c.id, { sortOrder: Number(e.target.value) })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
                  />
                </Field>
                <Field label="Blurb">
                  <textarea
                    value={c.blurb}
                    onChange={(e) => updateCategory(c.id, { blurb: e.target.value })}
                    rows={2}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
                  />
                </Field>
                <Field label="Card image URL">
                  <input
                    value={c.cardImage}
                    onChange={(e) => updateCategory(c.id, { cardImage: e.target.value })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
                  />
                </Field>
              </div>
              {c.cardImage ? (
                <img src={c.cardImage} alt="" className="mt-4 max-h-40 rounded-lg object-cover" />
              ) : null}
              <button
                type="button"
                disabled={savingId === `c-${c.id}`}
                onClick={() => saveCategory(c)}
                className="mt-4 rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white hover:bg-forest-light disabled:opacity-50"
              >
                {savingId === `c-${c.id}` ? 'Saving…' : 'Save category'}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-xl font-semibold text-ink">Products</h2>
        <p className="mt-1 text-sm text-muted">
          <code className="rounded bg-cream-dark px-1">image</code> is the main photo on listing and detail pages.
        </p>

        <div className="mt-8 rounded-2xl border-2 border-dashed border-gold/50 bg-gold/5 p-5 sm:p-6">
          <h3 className="font-display text-lg font-semibold text-ink">Add new product</h3>
          <p className="mt-1 text-sm text-muted">
            Paste an image URL (e.g. from Unsplash or your host). <strong className="text-ink">Slug</strong> becomes the
            link: <code className="rounded bg-white px-1">/product/your-slug</code>. Use filter keys like{' '}
            <code className="rounded bg-cream-dark px-1">kasavu</code>, <code className="rounded bg-cream-dark px-1">mundu</code>,{' '}
            <code className="rounded bg-cream-dark px-1">bridal</code> for dresses, or{' '}
            <code className="rounded bg-cream-dark px-1">wedding</code>, <code className="rounded bg-cream-dark px-1">festive</code>,{' '}
            <code className="rounded bg-cream-dark px-1">corporate</code> for hampers (or your own key — it may not match a filter chip).
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Category">
              <select
                value={newProduct.categoryId || categories[0]?.id || ''}
                onChange={(e) => setNewProduct((p) => ({ ...p, categoryId: e.target.value }))}
                className="w-full rounded-lg border border-cream-dark bg-white px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.slug})
                  </option>
                ))}
              </select>
            </Field>
            <Field label="URL slug (unique)">
              <input
                value={newProduct.slug}
                onChange={(e) => setNewProduct((p) => ({ ...p, slug: e.target.value }))}
                placeholder="e.g. gold-kasavu-saree"
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
              />
            </Field>
            <Field label="Product name">
              <input
                value={newProduct.name}
                onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
              />
            </Field>
            <Field label="Price (₹)">
              <input
                type="number"
                min={0}
                value={newProduct.price}
                onChange={(e) => setNewProduct((p) => ({ ...p, price: e.target.value }))}
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
              />
            </Field>
            <Field label="Sub-category (filter)">
              <input
                value={newProduct.subCategory}
                onChange={(e) => setNewProduct((p) => ({ ...p, subCategory: e.target.value }))}
                placeholder="kasavu / wedding / …"
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
              />
            </Field>
            <Field label="Sort order">
              <input
                type="number"
                value={newProduct.sortOrder}
                onChange={(e) => setNewProduct((p) => ({ ...p, sortOrder: e.target.value }))}
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
              />
            </Field>
            <Field label="Short description">
              <textarea
                value={newProduct.shortDescription}
                onChange={(e) => setNewProduct((p) => ({ ...p, shortDescription: e.target.value }))}
                rows={2}
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
              />
            </Field>
            <Field label="Full description">
              <textarea
                value={newProduct.description}
                onChange={(e) => setNewProduct((p) => ({ ...p, description: e.target.value }))}
                rows={3}
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
              />
            </Field>
            <Field label="Image URL">
              <input
                value={newProduct.image}
                onChange={(e) => setNewProduct((p) => ({ ...p, image: e.target.value }))}
                placeholder="https://…"
                className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
              />
            </Field>
          </div>
          {newProduct.image ? (
            <img src={newProduct.image} alt="" className="mt-4 max-h-40 rounded-lg border border-cream-dark object-cover" />
          ) : null}
          <button
            type="button"
            disabled={savingId === 'new-product'}
            onClick={() => addProduct()}
            className="mt-5 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-forest hover:brightness-95 disabled:opacity-50"
          >
            {savingId === 'new-product' ? 'Adding…' : 'Add product'}
          </button>
        </div>

        <ul className="mt-10 space-y-10">
          {products.map((p) => (
            <li key={p.id} className="rounded-2xl border border-cream-dark bg-white p-5 shadow-sm">
              <p className="text-xs text-muted">
                id: {p.id} · slug: <strong className="text-ink">{p.slug}</strong> · category: {p.category?.slug}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    value={p.name}
                    onChange={(e) => updateProduct(p.id, { name: e.target.value })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
                  />
                </Field>
                <Field label="Price (₹)">
                  <input
                    type="number"
                    value={p.price}
                    onChange={(e) => updateProduct(p.id, { price: Number(e.target.value) })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
                  />
                </Field>
                <Field label="Sub-category (filter key)">
                  <input
                    value={p.subCategory}
                    onChange={(e) => updateProduct(p.id, { subCategory: e.target.value })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
                  />
                </Field>
                <Field label="Sort order">
                  <input
                    type="number"
                    value={p.sortOrder}
                    onChange={(e) => updateProduct(p.id, { sortOrder: Number(e.target.value) })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm"
                  />
                </Field>
                <Field label="Short description">
                  <textarea
                    value={p.shortDescription}
                    onChange={(e) => updateProduct(p.id, { shortDescription: e.target.value })}
                    rows={2}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
                  />
                </Field>
                <Field label="Full description">
                  <textarea
                    value={p.description}
                    onChange={(e) => updateProduct(p.id, { description: e.target.value })}
                    rows={4}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
                  />
                </Field>
                <Field label="Image URL">
                  <input
                    value={p.image}
                    onChange={(e) => updateProduct(p.id, { image: e.target.value })}
                    className="w-full rounded-lg border border-cream-dark px-3 py-2 text-sm sm:col-span-2"
                  />
                </Field>
              </div>
              {p.image ? (
                <img src={p.image} alt="" className="mt-4 max-h-48 rounded-lg object-cover" />
              ) : null}
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={savingId === `p-${p.id}` || savingId === `del-${p.id}`}
                  onClick={() => saveProduct(p)}
                  className="rounded-full bg-forest px-5 py-2 text-sm font-semibold text-white hover:bg-forest-light disabled:opacity-50"
                >
                  {savingId === `p-${p.id}` ? 'Saving…' : 'Save product'}
                </button>
                <button
                  type="button"
                  disabled={savingId === `p-${p.id}` || savingId === `del-${p.id}`}
                  onClick={() => deleteProduct(p)}
                  className="rounded-full border border-red-200 bg-red-50 px-5 py-2 text-sm font-semibold text-red-800 hover:bg-red-100 disabled:opacity-50"
                >
                  {savingId === `del-${p.id}` ? 'Removing…' : 'Remove product'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
