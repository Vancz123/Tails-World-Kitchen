import { store } from '../data/store.js'

const getToken = (request) => {
  const authorization = request.headers.authorization || ''
  return authorization.startsWith('Bearer ') ? authorization.slice(7) : ''
}

export const authenticate = (request, response, next) => {
  const userId = store.sessions.get(getToken(request))
  const user = store.users.find((item) => item.id === userId)

  if (!user) {
    return response.status(401).json({ message: 'Sessão inválida.' })
  }

  request.user = user
  next()
}

export const authorize = (...roles) => (request, response, next) => {
  if (!roles.includes(request.user.role)) {
    return response.status(403).json({
      message: 'Não tens permissão para aceder a esta ação.',
    })
  }
  next()
}
