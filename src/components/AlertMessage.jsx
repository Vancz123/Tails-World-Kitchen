import PropTypes from 'prop-types'

export function AlertMessage({ tone, message }) {
  if (!message) return null
  return <div className={`alert alert-${tone}`}>{message}</div>
}

AlertMessage.propTypes = {
  tone: PropTypes.oneOf(['danger', 'success', 'warning']).isRequired,
  message: PropTypes.string,
}
