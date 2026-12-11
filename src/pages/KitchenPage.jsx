import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { apiRequest } from '../services/api'

export function KitchenPage() {
  const location = useLocation()
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')

  const loadOrders = () =>
    apiRequest('/orders')
      .then(setOrders)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadOrders()
    const interval = window.setInterval(loadOrders, 5000)
    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const section = location.hash.slice(1)
    if (!section) return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.hash])

  const updateStatus = async (id, status) => {
    setError('')
    try {
      await apiRequest(`/orders/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      await loadOrders()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section id="kitchen" className="page kitchen-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Área da cozinha</span>
          <h1>Pedidos do chefe</h1>
          <p>
            Os pedidos aparecem aqui como uma feature da cozinha. Atualiza o
            estado à medida que são preparados.
          </p>
        </div>
        <button className="btn btn-outline-primary" onClick={loadOrders}>
          Atualizar
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {orders.length === 0 && (
        <div className="empty-state">
          <span>✦</span>
          <h2>A cozinha está pronta!</h2>
          <p>Novos pedidos aparecerão aqui automaticamente.</p>
        </div>
      )}
      <div id="orders" className="order-grid">
        {orders.map((order) => (
          <article className={`order-card status-${order.status}`} key={order.id}>
            <div className="order-header">
              <span>Pedido #{order.id}</span>
              <strong>
                {order.status === 'new'
                  ? 'Novo'
                  : order.status === 'preparing'
                    ? 'A ser feito'
                    : order.status === 'ready'
                      ? 'Feito'
                      : 'Recebido'}
              </strong>
            </div>
            <h2>{order.customer}</h2>
            <ul>
              {order.items.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
            <div className="order-actions">
              {order.status === 'new' && (
                <button
                  className="btn btn-primary"
                  onClick={() => updateStatus(order.id, 'preparing')}
                >
                  Começar preparação
                </button>
              )}
              {order.status === 'preparing' && (
                <button
                  className="btn btn-success"
                  onClick={() => updateStatus(order.id, 'ready')}
                >
                  Marcar como feito
                </button>
              )}
              {order.status === 'ready' && (
                <button
                  className="btn btn-outline-success"
                  onClick={() => updateStatus(order.id, 'received')}
                >
                  Confirmar receção pelo consumidor
                </button>
              )}
              {order.status === 'received' && (
                <span className="delivered-label">Pedido recebido ✓</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
