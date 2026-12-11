import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'

export function ManagerOrdersPage() {
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadOrders = () =>
    apiRequest('/orders')
      .then(setOrders)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadOrders()
  }, [])

  const updateOrder = async (id, status) => {
    setError('')
    setNotice('')
    try {
      await apiRequest(`/orders/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      await loadOrders()
      setNotice('Estado do pedido atualizado.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section className="page manager-orders-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Área do gestor</span>
          <h1>Pedidos dos consumidores</h1>
          <p>Acompanhar preparação e conclusão.</p>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}
      <div className="manager-orders">
        {orders.map((order) => (
          <article className={`order-card status-${order.status}`} key={order.id}>
            <div className="order-header">
              <span>
                Pedido #{order.id} · {order.customer}
              </span>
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
            <p>{order.items.join(' + ')}</p>
            <div className="order-actions">
              {order.status === 'new' && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => updateOrder(order.id, 'preparing')}
                >
                  Colocar a ser feito
                </button>
              )}
              {order.status === 'preparing' && (
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={() => updateOrder(order.id, 'ready')}
                >
                  Marcar como feito
                </button>
              )}
              {order.status === 'ready' && (
                <span className="delivered-label">A aguardar receção</span>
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
