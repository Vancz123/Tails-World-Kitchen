import { store } from '../data/store.js'

export const listOrders = (_request, response) => {
  const orders =
    _request.user.role === 'consumer'
      ? store.orders.filter((order) => order.customerId === _request.user.id)
      : store.orders
  response.json(orders)
}

export const createOrder = (request, response) => {
  const { items } = request.body
  if (!Array.isArray(items) || items.length === 0) {
    return response.status(400).json({
      message: 'Seleciona pelo menos um menu para criar o pedido.',
    })
  }

  const order = {
    id: store.nextOrderId++,
    customer: request.user.name,
    customerId: request.user.id,
    items,
    status: 'new',
    createdAt: new Date().toISOString(),
  }
  store.orders.unshift(order)
  response.status(201).json(order)
}

export const updateOrder = (request, response) => {
  const order = store.orders.find(
    (item) => item.id === Number(request.params.id),
  )
  if (!order) {
    return response.status(404).json({ message: 'Pedido não encontrado.' })
  }
  const { status } = request.body
  const role = request.user.role
  const kitchenStatuses = ['preparing', 'ready']
  const receivedStatuses = ['received']
  const allowedStatuses = [...kitchenStatuses, ...receivedStatuses]

  if (
    !allowedStatuses.includes(status) ||
    (kitchenStatuses.includes(status) &&
      !['manager', 'kitchen'].includes(role)) ||
    (receivedStatuses.includes(status) &&
      !['kitchen', 'consumer'].includes(role))
  ) {
    return response.status(400).json({ message: 'Estado inválido.' })
  }
  if (
    role === 'consumer' &&
    status === 'received' &&
    order.customerId !== request.user.id
  ) {
    return response.status(403).json({
      message: 'Só podes receber o teu próprio pedido.',
    })
  }

  order.status = status
  response.json(order)
}
