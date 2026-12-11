import { readSession } from '../auth/sessionStorage'

export function apiRequest(path, options = {}) {
  const session = readSession()

  return fetch(`/api${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}),
      ...options.headers,
    },
    ...options,
  }).then(async (response) => {
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Não foi possível contactar a API.')
    }
    return data
  })
}
