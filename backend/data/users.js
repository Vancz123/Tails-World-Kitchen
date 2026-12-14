import { createHash } from 'node:crypto'

export const hashPassword = (password) =>
  createHash('sha256').update(password).digest('hex')

export const testAccounts = [
  { name: 'gestor', email: 'gestor@teste.pt', password: 'gestor123', role: 'manager' },
  { name: 'cozinha', email: 'cozinha@teste.pt', password: 'cozinha123', role: 'kitchen' },
  { name: 'cliente', email: 'cliente@teste.pt', password: 'cliente123', role: 'consumer' },
]

export const buildTestUsers = () =>
  testAccounts.map(({ name, email, password, role }, index) => ({
    id: index + 1,
    name,
    email,
    passwordHash: hashPassword(password),
    role,
  }))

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
