import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { RequireAdmin } from './components/RequireAdmin'
import { AdminAuthProvider } from './context/AdminAuthContext'
import { AdminCatalogPage } from './pages/AdminCatalogPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { ContactPage } from './pages/ContactPage'
import { DressesPage } from './pages/DressesPage'
import { HampersPage } from './pages/HampersPage'
import { HomePage } from './pages/HomePage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { SearchPage } from './pages/SearchPage'

export default function App() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/dresses" element={<DressesPage />} />
          <Route path="/hampers" element={<HampersPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminCatalogPage />
              </RequireAdmin>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AdminAuthProvider>
  )
}
