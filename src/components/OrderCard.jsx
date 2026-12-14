import PropTypes from 'prop-types'

export function OrderCard({ id, customer, items, status, statusLabel, footer, actions }) {
  return (
    <article className={`order-card status-${status}`}>
      <div className="order-header">
        <span>
          Pedido #{id}
          {customer ? ` · ${customer}` : ''}
        </span>
        <strong>{statusLabel}</strong>
      </div>
      {items && <p>{items.join(' + ')}</p>}
      {actions}
      {footer}
    </article>
  )
}

OrderCard.propTypes = {
  id: PropTypes.number.isRequired,
  customer: PropTypes.string,
  items: PropTypes.arrayOf(PropTypes.string),
  status: PropTypes.string.isRequired,
  statusLabel: PropTypes.string.isRequired,
  footer: PropTypes.node,
  actions: PropTypes.node,
}
