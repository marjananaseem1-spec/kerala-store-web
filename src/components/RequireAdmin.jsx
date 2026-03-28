import { Navigate, useLocation } from 'react-router-dom'
import { useAdminAuth } from '../context/AdminAuthContext'

export function RequireAdmin({ children }) {
  const { isReady, isAdmin } = useAdminAuth()
  const location = useLocation()

  if (!isReady) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center px-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-forest border-t-transparent" />
      </div>
    )
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return children
}
