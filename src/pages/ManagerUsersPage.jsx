import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'

export function ManagerUsersPage({ session, saveSession }) {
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
          <h1>Utilizadores</h1>
          <p>Criar contas e consultar nomes e níveis de acesso.</p>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}

      <div className="manager-layout">
        <form className="manager-form account-form" onSubmit={submit}>
          <h2>Criar conta e atribuir papel</h2>
          <div className="form-grid">
            <label>
              Nome
              <input
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                required
              />
            </label>
            <label>
              Senha
              <input
                type="password"
                minLength="6"
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
                required
              />
            </label>
            <label className="full-width">
              Papel
              <select
                value={form.role}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    role: event.target.value,
                  }))
                }
              >
                <option value="consumer">Consumidor</option>
                <option value="kitchen">Cozinha</option>
                <option value="manager">Gestor</option>
              </select>
            </label>
          </div>
          <button className="btn btn-primary">Criar conta</button>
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
                    onChange={(event) =>
                      updateRole(user.id, event.target.value)
                    }
                    disabled={updatingUserId === user.id}
                    aria-label={`Alterar papel de ${user.name}`}
                  >
                    <option value="consumer">Consumidor</option>
                    <option value="kitchen">Cozinha</option>
                    <option value="manager">Gestor</option>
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
