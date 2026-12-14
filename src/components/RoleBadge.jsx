import PropTypes from 'prop-types'
import { ROLE_LABELS } from './roleLabels'

export function RoleBadge({ role, labels = ROLE_LABELS }) {
  return <span className="role-pill">{labels[role] || role}</span>
}

RoleBadge.propTypes = {
  role: PropTypes.string.isRequired,
  labels: PropTypes.object,
}
