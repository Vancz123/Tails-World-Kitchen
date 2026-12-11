export const SESSION_KEY = 'tails-session'

export const readSession = () => {
  const saved = localStorage.getItem(SESSION_KEY)
  if (!saved) return null

  try {
    return JSON.parse(saved)
  } catch {
    localStorage.removeItem(SESSION_KEY)
    return null
  }
}

export const writeSession = (session) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export const removeSession = () => {
  localStorage.removeItem(SESSION_KEY)
}
