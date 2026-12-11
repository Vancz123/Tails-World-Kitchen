import { store } from '../data/store.js'
import { saveMenuState } from '../data/persistence.js'

const requiredFields = [
  'name',
  'location',
  'description',
  'starter',
  'main',
  'dessert',
  'price',
  'photo',
]

export const listMenu = (_request, response) => {
  response.json(store.menu)
}

export const addMenuItem = (request, response) => {
  const body = request.body
  if (
    requiredFields.some((field) => !body[field]) ||
    !Number.isFinite(Number(body.price))
  ) {
    return response.status(400).json({
      message: 'Preenche todos os campos do menu.',
    })
  }

  const item = {
    id: store.nextMenuId++,
    ...body,
    price: Number(body.price),
    icon: '🍽️',
    theme: body.location.toLowerCase().replace(/\s+/g, '-'),
  }
  if (
    !store.locations.some(
      (item) =>
        item.toLowerCase() === body.location.trim().toLowerCase(),
    )
  ) {
    store.locations.push(body.location.trim())
  }
  store.menu.push(item)
  saveMenuState(store)
  response.status(201).json(item)
}
