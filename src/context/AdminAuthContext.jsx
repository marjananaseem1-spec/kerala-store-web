import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { adminFetch, getAdminToken, setAdminToken } from '../api/adminApi'

const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const [isReady, setIsReady] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)

  const verify = useCallback(async () => {
    const token = getAdminToken()
    if (!token) {
      setIsAdmin(false)
      setIsReady(true)
      return
    }
    try {
      const res = await adminFetch('/api/admin/me')
      if (res.ok) {
        setIsAdmin(true)
      } else {
        setAdminToken(null)
        setIsAdmin(false)
      }
    } catch {
      setAdminToken(null)
      setIsAdmin(false)
    } finally {
      setIsReady(true)
    }
  }, [])

  useEffect(() => {
    verify()
  }, [verify])

  const login = useCallback(async (password) => {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      throw new Error(data.error || 'Login failed')
    }
    setAdminToken(data.token)
    setIsAdmin(true)
    setIsReady(true)
  }, [])

  const logout = useCallback(() => {
    setAdminToken(null)
    setIsAdmin(false)
  }, [])

  const value = useMemo(
    () => ({ isReady, isAdmin, login, logout, verify }),
    [isReady, isAdmin, login, logout, verify],
  )

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  return ctx
}
