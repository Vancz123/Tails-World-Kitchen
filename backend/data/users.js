import { createHash } from 'node:crypto'

export const hashPassword = (password) =>
  createHash('sha256').update(password).digest('hex')

export const initialUsers = [
  {
    id: 1,
    name: 'gestor',
    email: 'gestor@teste.pt',
    passwordHash: hashPassword('gestor123'),
    role: 'manager',
  },
  {
    id: 2,
    name: 'cozinha',
    email: 'cozinha@teste.pt',
    passwordHash: hashPassword('cozinha123'),
    role: 'kitchen',
  },
  {
    id: 3,
    name: 'cliente',
    email: 'cliente@teste.pt',
    passwordHash: hashPassword('cliente123'),
    role: 'consumer',
  },
]
