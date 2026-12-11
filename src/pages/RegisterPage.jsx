import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import tailsImage from '../assets/tails-adventure.png'
import { apiRequest } from '../services/api'

export function RegisterPage({ session }) {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (session) navigate(`/${session.role}`, { replace: true })
  }, [navigate, session])

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (password !== confirmation) {
      setError('As senhas não coincidem.')
      return
    }

    setLoading(true)
    try {
      await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      })
      navigate('/login', { replace: true })
    } catch (requestError) {
      setError(requestError.message)
    }

    setLoading(false)
  }

  return (
    <section className="login-page register-page">
      <div className="login-card">
        <div className="login-copy">
          <span className="eyebrow">Nova conta</span>
          <h1>Junta-te à aventura!</h1>
          <p>
            O registo público cria apenas uma conta de Consumidor. O gestor
            atribui os restantes papéis.
          </p>
        </div>
        <form className="login-form" onSubmit={submit}>
          <h2>Criar conta</h2>
          <label>
            Nome
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            Senha
            <input
              type="password"
              minLength="6"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <label>
            Confirmar senha
            <input
              type="password"
              minLength="6"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              required
            />
          </label>
          {error && <div className="alert alert-danger">{error}</div>}
          <button className="btn btn-primary btn-lg w-100" disabled={loading}>
            {loading ? 'A criar...' : 'Registar como Consumidor'}
          </button>
          <button
            type="button"
            className="btn btn-link w-100 mt-2"
            onClick={() => navigate('/login')}
          >
            Já tenho conta
          </button>
        </form>
      </div>
      <img className="tails-hero" src={tailsImage} alt="Tails e Sonic" />
    </section>
  )
}
