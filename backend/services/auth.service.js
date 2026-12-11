import { randomUUID } from 'node:crypto'
import { store } from '../data/store.js'
import { hashPassword } from '../data/users.js'

export const findUserByName = (name) =>
  store.users.find(
    (user) => user.name.toLowerCase() === name?.trim().toLowerCase(),
  )

export const findUserByEmail = (email) =>
  store.users.find(
    (user) => user.email?.toLowerCase() === email?.trim().toLowerCase(),
  )

export const createUser = ({ name, email, password, role }) => {
  const user = {
    id: store.nextUserId++,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    passwordHash: hashPassword(password),
    role,
  }
  store.users.push(user)
  return user
}

export const loginUser = (email, password) => {
  const user = findUserByEmail(email)
  if (!user || user.passwordHash !== hashPassword(password || '')) {
    return null
  }

  const token = randomUUID()
  store.sessions.set(token, user.id)
  return { token, user: publicUser(user) }
}

export const publicUser = (user) => ({
  name: user.name,
  email: user.email,
  role: user.role,
})
