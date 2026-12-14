import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import tailsImage from '../assets/tails-adventure.png'
import { AlertMessage } from '../components/AlertMessage'
import { StatusButton } from '../components/StatusButton'
import { useAuth } from '../auth/useAuth'
import { apiRequest } from '../services/api'

export function RegisterPage({
  heading = 'Junta-te à aventura!',
  submitLabel = 'Registar como Consumidor',
  loginLabel = 'Já tenho conta',
  minPasswordLength = 6,
}) {
  const { session } = useAuth()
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
          <h1>{heading}</h1>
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
              minLength={minPasswordLength}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
          <label>
            Confirmar senha
            <input
              type="password"
              minLength={minPasswordLength}
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              required
            />
          </label>
          <AlertMessage tone="danger" message={error} />
          <StatusButton
            label={loading ? 'A criar...' : submitLabel}
            disabled={loading}
          />
          <button
            type="button"
            className="btn btn-link w-100 mt-2"
            onClick={() => navigate('/login')}
          >
            {loginLabel}
          </button>
        </form>
      </div>
      <img className="tails-hero" src={tailsImage} alt="Tails e Sonic" />
    </section>
  )
}

RegisterPage.propTypes = {
  heading: PropTypes.string,
  submitLabel: PropTypes.string,
  loginLabel: PropTypes.string,
  minPasswordLength: PropTypes.number,
}
