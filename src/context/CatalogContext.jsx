import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const CatalogContext = createContext(null)

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState([])
  const [homeCategories, setHomeCategories] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setStatus('loading')
    setError(null)
    try {
      const [pRes, cRes] = await Promise.all([fetch('/api/products'), fetch('/api/categories')])
      if (!pRes.ok) throw new Error(`Products: ${pRes.status}`)
      if (!cRes.ok) throw new Error(`Categories: ${cRes.status}`)
      const [pData, cData] = await Promise.all([pRes.json(), cRes.json()])
      setProducts(pData)
      setHomeCategories(cData)
      setStatus('ok')
    } catch (e) {
      setError(e?.message || 'Could not load catalog. Is the API running?')
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const getProductBySlug = useCallback(
    (slug) => products.find((p) => p.slug === slug),
    [products],
  )

  const value = useMemo(
    () => ({
      products,
      homeCategories,
      status,
      error,
      reload: load,
      getProductBySlug,
    }),
    [products, homeCategories, status, error, load, getProductBySlug],
  )

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog() {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider')
  return ctx
}
