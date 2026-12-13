import { Router } from 'express'
import * as auth from '../controllers/auth.controller.js'
import * as users from '../controllers/users.controller.js'
import * as menu from '../controllers/menu.controller.js'
import * as orders from '../controllers/orders.controller.js'
import * as suggestions from '../controllers/suggestions.controller.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.post('/auth/register', auth.register)
router.post('/auth/login', auth.login)
router.post('/auth/logout', authenticate, auth.logout)

router.post('/users', authenticate, authorize('manager'), users.createAccount)
router.get('/users', authenticate, authorize('manager'), users.listAccounts)
router.put(
  '/users/:id',
  authenticate,
  authorize('manager'),
  users.updateRole,
)

router.get('/menu', menu.listMenu)
router.post('/menu', authenticate, authorize('manager'), menu.addMenuItem)

router.get(
  '/orders',
  authenticate,
  authorize('consumer', 'manager', 'kitchen'),
  orders.listOrders,
)
router.post('/orders', authenticate, authorize('consumer'), orders.createOrder)
router.put(
  '/orders/:id',
  authenticate,
  authorize('consumer', 'manager', 'kitchen'),
  orders.updateOrder,
)

router.get('/suggestions', suggestions.listSuggestions)
router.post('/suggestions', suggestions.createSuggestion)
router.get('/locations', suggestions.listLocations)
router.post(
  '/suggestions/:id/add-to-menu',
  authenticate,
  authorize('manager'),
  suggestions.addSuggestionToMenu,
)

export default router
