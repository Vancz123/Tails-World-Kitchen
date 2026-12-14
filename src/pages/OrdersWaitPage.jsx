import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import { AlertMessage } from '../components/AlertMessage'
import { PageHeading } from '../components/PageHeading'
import { EmptyState } from '../components/EmptyState'
import { StatusButton } from '../components/StatusButton'
import { apiRequest } from '../services/api'

const STATUS_LABELS = {
  new: 'Pedido recebido',
  preparing: 'A ser feito',
  ready: 'Pronto',
  received: 'Recebido',
}

export function OrdersWaitPage({
  heading = 'Espera do pedido',
  maxOrdersVisible = 10,
  refreshIntervalMs = 0,
}) {
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadOrders = () =>
    apiRequest('/orders')
      .then(setOrders)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadOrders()
    if (refreshIntervalMs > 0) {
      const interval = window.setInterval(loadOrders, refreshIntervalMs)
      return () => window.clearInterval(interval)
    }
  }, [refreshIntervalMs])

  const receiveOrder = async (id) => {
    setError('')
    setNotice('')
    try {
      await apiRequest(`/orders/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'received' }),
      })
      await loadOrders()
      setNotice('Pedido recebido. Bom apetite!')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const goBackToMenu = () => navigate('/consumer')

  return (
    <section id="wait" className="page consumer-orders">
      <PageHeading
        eyebrow="Os teus pedidos"
        title={heading}
        description="Acompanha o estado do teu pedido em tempo real."
        action={
          <StatusButton
            tone="outline-primary"
            label="Ver o menu"
            onClick={goBackToMenu}
          />
        }
      />

      <AlertMessage tone="danger" message={error} />
      <AlertMessage tone="success" message={notice} />

      {orders.length === 0 && (
        <EmptyState
          title="Ainda não criaste pedidos."
          description="Escolhe um menu e o pedido aparecerá aqui para acompanhamento."
        />
      )}

      {orders.slice(0, maxOrdersVisible).map((order) => (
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
          <div className="order-actions">
            {order.status === 'ready' && (
              <StatusButton
                tone="success"
                label="Confirmar receção"
                onClick={() => receiveOrder(order.id)}
              />
            )}
            {order.status === 'received' && (
              <span className="delivered-label">Pedido recebido ✓</span>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}

OrdersWaitPage.propTypes = {
  heading: PropTypes.string,
  maxOrdersVisible: PropTypes.number,
  refreshIntervalMs: PropTypes.number,
}
