import { createContext } from 'react'
import PropTypes from 'prop-types'

export const AuthContext = createContext(null)

export const authValueShape = PropTypes.shape({
  session: PropTypes.object,
  saveSession: PropTypes.func.isRequired,
  clearSession: PropTypes.func.isRequired,
  isAuthenticated: PropTypes.bool.isRequired,
  userName: PropTypes.string.isRequired,
  userRole: PropTypes.string,
  hasRole: PropTypes.func.isRequired,
})

export default AuthContext
