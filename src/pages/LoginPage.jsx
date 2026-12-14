import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import tailsImage from '../assets/tails-adventure.png'
import { AlertMessage } from '../components/AlertMessage'
import { StatusButton } from '../components/StatusButton'
import { useAuth } from '../auth/useAuth'
import { apiRequest } from '../services/api'

export function LoginPage({
  title = 'Entrar na aventura',
  heading = 'Uma aventura de sabor em todo o mundo!',
  registerLabel = 'Criar conta de Consumidor',
}) {
  const { session, saveSession } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      })
      saveSession({ ...data.user, token: data.token })
      navigate(`/${data.user.role}`)
    } catch (requestError) {
      setError(requestError.message)
    }

    setLoading(false)
  }

  if (session) {
    return <Navigate to={`/${session.role}`} replace />
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-copy">
          <span className="eyebrow">Bem-vindo ao restaurante</span>
          <h1>{heading}</h1>
          <p>
            Inicia sessão com a tua conta numa cozinha inspirada nas viagens
            de Sonic e Tails.
          </p>
          <div className="feature-row">
            <span>✦ Menu mundial</span>
            <span>✦ Pedidos em tempo real</span>
          </div>
        </div>
        <form className="login-form" onSubmit={submit}>
          <h2>{title}</h2>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="o.teu@email.pt"
              required
            />
          </label>
          <label>
            Senha
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="A tua senha"
              required
            />
          </label>
          <AlertMessage tone="danger" message={error} />
          <StatusButton
            label={loading ? 'A entrar...' : 'Começar a aventura'}
            disabled={loading}
          />
          <button
            type="button"
            className="btn btn-link w-100 mt-2"
            onClick={() => navigate('/register')}
          >
            {registerLabel}
          </button>
          <small className="manager-hint">
            Contas iniciais:
            <br />
            <strong>gestor@teste.pt</strong> / gestor123 ·{' '}
            <strong>cozinha@teste.pt</strong> / cozinha123 ·{' '}
            <strong>cliente@teste.pt</strong> / cliente123
          </small>
        </form>
      </div>
      <img className="tails-hero" src={tailsImage} alt="Tails e Sonic" />
    </section>
  )
}

LoginPage.propTypes = {
  title: PropTypes.string,
  heading: PropTypes.string,
  registerLabel: PropTypes.string,
}
