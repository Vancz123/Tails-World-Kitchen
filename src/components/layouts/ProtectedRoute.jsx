import { Navigate } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'

export function ProtectedRoute({ role, children }) {
  const { session, isAuthenticated, hasRole } = useAuth()

  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (role && !hasRole(role)) return <Navigate to="/403" replace />

  return typeof children === 'function' ? children(session) : children
}
