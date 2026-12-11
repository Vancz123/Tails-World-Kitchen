import {
  createUser,
  findUserByName,
  findUserByEmail,
  loginUser,
  publicUser,
} from '../services/auth.service.js'
import { store } from '../data/store.js'

const getToken = (request) => {
  const authorization = request.headers.authorization || ''
  return authorization.startsWith('Bearer ') ? authorization.slice(7) : ''
}

export const register = (request, response) => {
  const { name, email, password } = request.body
  if (
    !name?.trim() ||
    !email?.trim() ||
    !email.includes('@') ||
    !password ||
    password.length < 6
  ) {
    return response.status(400).json({
      message: 'Indica nome, email válido e senha com pelo menos 6 caracteres.',
    })
  }
  if (findUserByName(name)) {
    return response.status(409).json({ message: 'Esse nome já está registado.' })
  }
  if (findUserByEmail(email)) {
    return response.status(409).json({
      message: 'Esse email já está registado.',
    })
  }

  const user = createUser({ name, email, password, role: 'consumer' })
  response.status(201).json({ user: publicUser(user) })
}

export const login = (request, response) => {
  const result = loginUser(request.body.email, request.body.password)
  if (!result) {
    return response.status(401).json({
      message: 'Email ou senha incorretos.',
    })
  }
  response.json(result)
}

export const logout = (request, response) => {
  store.sessions.delete(getToken(request))
  response.json({ message: 'Sessão terminada.' })
}
