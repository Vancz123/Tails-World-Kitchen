import {
  createUser,
  findUserByName,
  findUserByEmail,
  publicUser,
} from '../services/auth.service.js'
import { store } from '../data/store.js'

const validRoles = ['consumer', 'manager', 'kitchen']

export const listAccounts = (_request, response) => {
  response.json(
    store.users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    })),
  )
}

export const createAccount = (request, response) => {
  const { name, email, password, role } = request.body
  if (
    !name?.trim() ||
    !email?.trim() ||
    !email.includes('@') ||
    !password ||
    password.length < 6 ||
    !validRoles.includes(role)
  ) {
    return response.status(400).json({
      message: 'Preenche nome, email válido, senha válida e papel.',
    })
  }
  if (findUserByName(name)) {
    return response.status(409).json({
      message: 'Esse nome já está registado.',
    })
  }
  if (findUserByEmail(email)) {
    return response.status(409).json({
      message: 'Esse email já está registado.',
    })
  }

  const user = createUser({ name, email, password, role })
  response.status(201).json({ user: publicUser(user) })
}

export const updateRole = (request, response) => {
  const userId = Number(request.params.id)
  const { role } = request.body

  if (!validRoles.includes(role)) {
    return response.status(400).json({
      message: 'Seleciona um papel válido.',
    })
  }

  const user = store.users.find((item) => item.id === userId)
  if (!user) {
    return response.status(404).json({
      message: 'Conta não encontrada.',
    })
  }

  user.role = role
  response.json({ user: publicUser(user) })
}
