import { Navigate } from 'react-router-dom'

export function ProtectedRoute({ session, role, children }) {
  if (!session) return <Navigate to="/login" replace />
  if (role && session.role !== role) return <Navigate to="/403" replace />
  return children
}
