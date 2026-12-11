import { useNavigate } from 'react-router-dom'
import { removeSession } from '../../auth/sessionStorage'
import { apiRequest } from '../../services/api'

const ROLE_LABELS = {
  consumer: 'Consumidor',
  manager: 'Gestor',
  kitchen: 'Cozinha',
}

export function AppShell({ session, children }) {
  const navigate = useNavigate()
  const goTo = (pathname, hash) =>
    navigate({ pathname, ...(hash ? { hash: `#${hash}` } : {}) })

  const logout = async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' })
    } catch (error) {
      console.error('Não foi possível terminar a sessão no servidor.', error)
    }

    removeSession()
    window.location.replace(`${window.location.origin}/`)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => navigate('/')}>
          <span className="brand-wing">✦</span>
          <span>Tails&apos; World Kitchen</span>
        </button>
        <nav className="navbar-links" aria-label="Navegação principal">
          {session?.role === 'consumer' && (
            <button type="button" onClick={() => goTo('/consumer', 'wait')}>
              Espera do pedido
            </button>
          )}
          {session?.role === 'manager' && (
            <>
              <button type="button" onClick={() => goTo('/manager')}>
                Painel
              </button>
              <button type="button" onClick={() => goTo('/manager/users')}>
                Utilizadores
              </button>
              <button type="button" onClick={() => goTo('/manager/menu')}>
                Publicar Menu
              </button>
              <button
                type="button"
                onClick={() => goTo('/manager/suggestions')}
              >
                Sugestões
              </button>
              <button type="button" onClick={() => goTo('/manager/orders')}>
                Pedidos
              </button>
            </>
          )}
          {session && <span className="navbar-divider" aria-hidden="true" />}
          {session?.role === 'kitchen' && (
            <button
              type="button"
              className="navbar-protected-action"
              onClick={() => goTo('/kitchen', 'kitchen')}
            >
              Cozinha
            </button>
          )}
          {session?.role === 'kitchen' && (
            <span className="navbar-divider" aria-hidden="true" />
          )}
          {(!session || session.role !== 'manager') && (
            <button type="button" onClick={() => goTo('/suggestions')}>
              Sugestões
            </button>
          )}
          <button type="button" onClick={() => goTo('/about')}>
            About Us
          </button>
          {(!session || session.role !== 'manager') && (
            <button type="button" onClick={() => goTo('/consumer')}>
              Menu Público
            </button>
          )}
          {session?.role === 'manager' && (
            <button type="button" onClick={() => goTo('/consumer')}>
              Menu Público
            </button>
          )}
          {!session && (
            <>
              <button type="button" onClick={() => goTo('/register')}>
                Registar
              </button>
              <button
                type="button"
                className="navbar-login"
                onClick={() => goTo('/login')}
              >
                Login
              </button>
            </>
          )}
        </nav>
        {session && (
          <div className="topbar-actions">
            <span className="role-pill">{ROLE_LABELS[session.role]}</span>
            <span className="user-name">Olá! {session.name}</span>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={logout}
            >
              Logout
            </button>
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer>
        <span>Restaurante inspirado no mundo de Sonic Unleashed</span>
        <span>Projeto React + Bootstrap + Express + FileFinderAPI + </span>
      </footer>
    </div>
  )
}
