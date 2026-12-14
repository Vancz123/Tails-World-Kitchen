import { useCallback, useMemo, useState } from 'react'
import {
  readSession,
  removeSession,
  writeSession,
} from './sessionStorage'

export function useSession() {
  const [session, setSession] = useState(readSession)

  const saveSession = (nextSession) => {
    writeSession(nextSession)
    setSession(nextSession)
  }

  const clearSession = () => {
    removeSession()
    setSession(null)
  }

  const isAuthenticated = Boolean(session)
  const userName = session?.name ?? ''
  const userRole = session?.role ?? null

  const hasRole = useCallback(
    (...roles) => Boolean(session) && roles.some((role) => session.role === role),
    [session],
  )

  return useMemo(
    () => ({
      session,
      saveSession,
      clearSession,
      isAuthenticated,
      userName,
      userRole,
      hasRole,
    }),
    // Recalcular sempre que a sessão mudar (os valores derivados dependem dela)
    [session, isAuthenticated, userName, userRole, hasRole],
  )
}
