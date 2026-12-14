import PropTypes from 'prop-types'

export function StatusButton({ tone = 'primary', label, onClick, disabled, type = 'submit' }) {
  return (
    <button
      type={type}
      className={`btn btn-${tone}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

StatusButton.propTypes = {
  tone: PropTypes.string,
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(['submit', 'button', 'reset']),
}
