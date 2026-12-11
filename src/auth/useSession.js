import { useState } from 'react'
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

  return { session, saveSession, clearSession }
}
