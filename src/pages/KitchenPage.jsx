import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PropTypes from 'prop-types'
import { AlertMessage } from '../components/AlertMessage'
import { EmptyState } from '../components/EmptyState'
import { MessageCard } from '../components/MessageCard'
import { PageHeading } from '../components/PageHeading'
import { apiRequest } from '../services/api'

const STATUS_CONFIG = {
  new: {
    label: 'Novo',
    tone: 'new',
    actionLabel: 'Começar preparação',
    nextStatus: 'preparing',
  },
  preparing: {
    label: 'A ser feito',
    tone: 'preparing',
    actionLabel: 'Marcar como feito',
    nextStatus: 'ready',
  },
  ready: {
    label: 'Feito',
    tone: 'ready',
    actionLabel: 'Confirmar receção pelo consumidor',
    nextStatus: 'received',
  },
  received: {
    label: 'Recebido',
    tone: 'received',
    actionLabel: 'Pedido recebido ✓',
  },
}

const formatOrderTime = (createdAt) => {
  if (!createdAt) return 'Agora'
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return 'Agora'
  return date.toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function KitchenPage({ refreshIntervalMs = 5000, heading }) {
  const location = useLocation()
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')

  const loadOrders = () =>
    apiRequest('/orders')
      .then(setOrders)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadOrders()
    const interval = window.setInterval(loadOrders, refreshIntervalMs)
    return () => window.clearInterval(interval)
  }, [refreshIntervalMs])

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
        method: 'PUT',
        body: JSON.stringify({ status }),
      })
      await loadOrders()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section id="kitchen" className="page kitchen-page">
      <PageHeading
        eyebrow="Área da cozinha"
        title={heading || 'Pedidos do chefe'}
        description="Os pedidos aparecem aqui como uma feature da cozinha. Atualiza o estado à medida que são preparados."
        action={
          <button className="btn btn-outline-primary" onClick={loadOrders}>
            Atualizar
          </button>
        }
      />

      <AlertMessage tone="danger" message={error} />
      {orders.length === 0 && (
        <EmptyState
          title="A cozinha está pronta!"
          description="Novos pedidos aparecerão aqui automaticamente."
        />
      )}
      <div id="orders" className="order-grid">
        {orders.map((order) => {
          const status = STATUS_CONFIG[order.status] || STATUS_CONFIG.new

          return (
            <MessageCard
              key={order.id}
              name={order.customer}
              role={`Pedido #${order.id} · ${status.label}`}
              time={formatOrderTime(order.createdAt)}
              statusTone={status.tone}
              actionLabel={status.actionLabel}
              onAction={
                status.nextStatus
                  ? () => updateStatus(order.id, status.nextStatus)
                  : undefined
              }
            >
              <ul>
                {order.items.map((item, index) => (
                  <li key={`${item}-${index}`}>{item}</li>
                ))}
              </ul>
            </MessageCard>
          )
        })}
      </div>
    </section>
  )
}

KitchenPage.propTypes = {
  refreshIntervalMs: PropTypes.number,
  heading: PropTypes.string,
}
