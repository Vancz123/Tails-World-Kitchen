import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { AlertMessage } from '../components/AlertMessage'
import { StatusButton } from '../components/StatusButton'
import { useAuth } from '../auth/useAuth'
import { apiRequest } from '../services/api'

const ROLE_OPTIONS = [
  { value: 'consumer', label: 'Consumidor' },
  { value: 'kitchen', label: 'Cozinha' },
  { value: 'manager', label: 'Gestor' },
]

export function ManagerUsersPage({ heading = 'Utilizadores' }) {
  const { session, saveSession } = useAuth()
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'consumer',
  })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [updatingUserId, setUpdatingUserId] = useState(null)

  const loadUsers = () =>
    apiRequest('/users')
      .then(setUsers)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadUsers()
  }, [])

  const updateField = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    try {
      await apiRequest('/users', {
        method: 'POST',
        body: JSON.stringify(form),
      })
      setForm({ name: '', email: '', password: '', role: 'consumer' })
      await loadUsers()
      setNotice('Conta criada com sucesso.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const updateRole = async (userId, role) => {
    setError('')
    setNotice('')
    setUpdatingUserId(userId)
    try {
      const data = await apiRequest(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify({ role }),
      })
      setUsers((current) =>
        current.map((user) =>
          user.id === userId ? { ...user, role: data.user.role } : user,
        ),
      )
      if (session.email === users.find((user) => user.id === userId)?.email) {
        saveSession({ ...session, role: data.user.role })
      }
      setNotice('Papel da conta atualizado com sucesso.')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setUpdatingUserId(null)
    }
  }

  return (
    <section className="page manager-users-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Área do gestor</span>
          <h1>{heading}</h1>
          <p>Criar contas e consultar nomes e níveis de acesso.</p>
        </div>
      </div>

      <AlertMessage tone="danger" message={error} />
      <AlertMessage tone="success" message={notice} />

      <div className="manager-layout">
        <form className="manager-form account-form" onSubmit={submit}>
          <h2>Criar conta e atribuir papel</h2>
          <div className="form-grid">
            <label>
              Nome
              <input value={form.name} onChange={updateField('name')} required />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={updateField('email')}
                required
              />
            </label>
            <label>
              Senha
              <input
                type="password"
                minLength="6"
                value={form.password}
                onChange={updateField('password')}
                required
              />
            </label>
            <label className="full-width">
              Papel
              <select value={form.role} onChange={updateField('role')}>
                {ROLE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <StatusButton label="Criar conta" />
        </form>

        <aside className="menu-summary">
          <span className="eyebrow">Contas registadas</span>
          <h2>{users.length} utilizadores</h2>
          {users.map((user) => (
            <div className="summary-item" key={user.id}>
              <div>
                <strong>{user.name}</strong>
                <small>{user.email}</small>
                <label className="role-control">
                  Papel
                  <select
                    className="role-select"
                    value={user.role}
                    onChange={(event) => updateRole(user.id, event.target.value)}
                    disabled={updatingUserId === user.id}
                    aria-label={`Alterar papel de ${user.name}`}
                  >
                    {ROLE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}

ManagerUsersPage.propTypes = {
  heading: PropTypes.string,
}
