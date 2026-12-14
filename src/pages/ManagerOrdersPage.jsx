import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { AlertMessage } from '../components/AlertMessage'
import { StatusButton } from '../components/StatusButton'
import { apiRequest } from '../services/api'

const STATUS_FLOW = {
  new: { label: 'Novo', next: 'preparing', actionLabel: 'Colocar a ser feito', tone: 'primary' },
  preparing: { label: 'A ser feito', next: 'ready', actionLabel: 'Marcar como feito', tone: 'success' },
  ready: { label: 'Feito' },
  received: { label: 'Recebido' },
}

export function ManagerOrdersPage({ heading, emptyMessage }) {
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
        method: 'PUT',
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
          <h1>{heading || 'Pedidos dos consumidores'}</h1>
          <p>Acompanhar preparação e conclusão.</p>
        </div>
      </div>

      <AlertMessage tone="danger" message={error} />
      <AlertMessage tone="success" message={notice} />
      <div className="manager-orders">
        {orders.length === 0 && emptyMessage && <p>{emptyMessage}</p>}
        {orders.map((order) => {
          const config = STATUS_FLOW[order.status] || STATUS_FLOW.new

          return (
            <article
              className={`order-card status-${order.status}`}
              key={order.id}
            >
              <div className="order-header">
                <span>
                  Pedido #{order.id} · {order.customer}
                </span>
                <strong>{config.label}</strong>
              </div>
              <p>{order.items.join(' + ')}</p>
              <div className="order-actions">
                {config.next ? (
                  <StatusButton
                    tone={config.tone}
                    label={config.actionLabel}
                    onClick={() => updateOrder(order.id, config.next)}
                  />
                ) : (
                  <span className="delivered-label">
                    {order.status === 'ready'
                      ? 'A aguardar receção'
                      : 'Pedido recebido ✓'}
                  </span>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

ManagerOrdersPage.propTypes = {
  heading: PropTypes.string,
  emptyMessage: PropTypes.string,
}
