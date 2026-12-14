import { useMemo } from 'react'
import { AuthContext, authValueShape } from './authContext'
import { useSession } from './useSession'

export function AuthProvider({ children }) {
  const auth = useSession()
  const value = useMemo(() => auth, [auth])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

AuthProvider.propTypes = authValueShape
