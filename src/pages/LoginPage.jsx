import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import tailsImage from '../assets/tails-adventure.png'
import { apiRequest } from '../services/api'

export function LoginPage({ session, saveSession }) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (session) navigate(`/${session.role}`, { replace: true })
  }, [navigate, session])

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

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="login-copy">
          <span className="eyebrow">Bem-vindo ao restaurante</span>
          <h1>Uma aventura de sabor em todo o mundo!</h1>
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
          <h2>Entrar na aventura</h2>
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
          {error && <div className="alert alert-danger">{error}</div>}
          <button className="btn btn-primary btn-lg w-100" disabled={loading}>
            {loading ? 'A entrar...' : 'Começar a aventura'}
          </button>
          <button
            type="button"
            className="btn btn-link w-100 mt-2"
            onClick={() => navigate('/register')}
          >
            Criar conta de Consumidor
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
