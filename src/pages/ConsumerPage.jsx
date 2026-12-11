import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { menuPhotos } from '../data/menuPhotos'
import { apiRequest } from '../services/api'

const STATUS_LABELS = {
  new: 'Pedido recebido',
  preparing: 'A ser feito',
  ready: 'Pronto',
  received: 'Recebido',
}

export function ConsumerPage({ session }) {
  const navigate = useNavigate()
  const routeLocation = useLocation()
  const [menu, setMenu] = useState([])
  const [orders, setOrders] = useState([])
  const [location, setLocation] = useState('Todos')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)

  const loadOrders = () =>
    apiRequest('/orders')
      .then(setOrders)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    apiRequest('/menu')
      .then(setMenu)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
    if (session?.role === 'consumer') loadOrders()
  }, [session?.role])

  useEffect(() => {
    const section = routeLocation.hash.slice(1)
    if (!section) return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [routeLocation.hash])

  const locations = useMemo(
    () => ['Todos', ...new Set(menu.map((item) => item.location))],
    [menu],
  )
  const visibleMenu =
    location === 'Todos'
      ? menu
      : menu.filter((item) => item.location === location)

  const chooseMenu = async (item) => {
    if (!session) {
      navigate('/login')
      return
    }
    if (session.role !== 'consumer') {
      setError('Apenas contas de Consumidor podem criar pedidos.')
      return
    }
    setError('')
    setNotice('')
    try {
      await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({ items: [item.name] }),
      })
      await loadOrders()
      setNotice(`${item.name} foi escolhido e o pedido foi criado automaticamente.`)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const receiveOrder = async (id) => {
    setError('')
    try {
      await apiRequest(`/orders/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: 'received' }),
      })
      await loadOrders()
      setNotice('Pedido recebido. Bom apetite!')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section id="menu" className="page consumer-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Menu mundial</span>
          <h1>Escolhe o teu menu</h1>
          <p>Ao escolheres, o pedido é criado automaticamente.</p>
        </div>
      </div>

      <div className="location-tabs">
        {locations.map((name) => (
          <button
            className={location === name ? 'active' : ''}
            key={name}
            onClick={() => setLocation(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}
      {loading && <div className="loading">A preparar o menu...</div>}

      <div className="menu-grid">
        {visibleMenu.map((item) => (
          <article className="menu-card" key={item.id}>
            <img
              className="menu-photo"
              src={menuPhotos[item.photo] || item.photo}
              alt={`Imagem do jogo: ${item.location}`}
            />
            <div className="menu-card-body">
              <span className="location-tag">{item.location}</span>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <div className="dish-list">
                <span>Entrada: {item.starter}</span>
                <span>Principal: {item.main}</span>
                <span>Sobremesa: {item.dessert}</span>
              </div>
              <div className="card-footer-row">
                <strong>{item.price.toFixed(2)} €</strong>
                <button
                  className="btn btn-primary"
                  onClick={() => chooseMenu(item)}
                >
                  Escolher e pedir
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {session?.role === 'consumer' && (
        <div id="wait" className="consumer-orders">
          <span className="eyebrow">Os teus pedidos</span>
          <h2>Acompanhar pedido</h2>
          {orders.length === 0 && <p>Ainda não criaste pedidos.</p>}
          {orders.map((order) => (
            <article
              className={`order-card status-${order.status}`}
              key={order.id}
            >
              <div className="order-header">
                <span>Pedido #{order.id}</span>
                <strong>{STATUS_LABELS[order.status]}</strong>
              </div>
              <ul>
                {order.items.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
              {order.status === 'ready' && (
                <button
                  className="btn btn-success"
                  onClick={() => receiveOrder(order.id)}
                >
                  Confirmar receção
                </button>
              )}
              {order.status === 'received' && (
                <span className="delivered-label">Pedido recebido ✓</span>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
