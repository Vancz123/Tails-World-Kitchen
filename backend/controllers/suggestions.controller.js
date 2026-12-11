import { store } from '../data/store.js'
import { saveMenuState } from '../data/persistence.js'

export const listSuggestions = (_request, response) => {
  response.json(store.suggestions)
}

export const listLocations = (_request, response) => {
  response.json(store.locations)
}

export const createSuggestion = (request, response) => {
  const { name, location, description, starter, main, dessert, photo } =
    request.body

  if (
    !name?.trim() ||
    !location?.trim() ||
    !description?.trim() ||
    !starter?.trim() ||
    !main?.trim() ||
    !dessert?.trim() ||
    !photo
  ) {
    return response.status(400).json({
      message: 'Preenche todos os campos e escolhe uma foto.',
    })
  }

  const normalizedLocation = location.trim()
  if (
    !store.locations.some(
      (item) => item.toLowerCase() === normalizedLocation.toLowerCase(),
    )
  ) {
    store.locations.push(normalizedLocation)
  }

  const suggestion = {
    id: store.nextSuggestionId++,
    name: name.trim(),
    location: normalizedLocation,
    description: description.trim(),
    starter: starter.trim(),
    main: main.trim(),
    dessert: dessert.trim(),
    photo,
    status: 'pending',
    createdAt: new Date().toISOString(),
  }

  store.suggestions.unshift(suggestion)
  response.status(201).json(suggestion)
}

export const addSuggestionToMenu = (request, response) => {
  const suggestion = store.suggestions.find(
    (item) => item.id === Number(request.params.id),
  )
  if (!suggestion) {
    return response.status(404).json({
      message: 'Sugestão não encontrada.',
    })
  }
  if (suggestion.status === 'accepted') {
    return response.status(409).json({
      message: 'Esta sugestão já foi adicionada ao menu.',
    })
  }

  const price = Number(request.body.price)
  if (!Number.isFinite(price) || price <= 0) {
    return response.status(400).json({
      message: 'Indica um preço válido.',
    })
  }

  const item = {
    id: store.nextMenuId++,
    name: suggestion.name,
    location: suggestion.location,
    description: suggestion.description,
    starter: suggestion.starter,
    main: suggestion.main,
    dessert: suggestion.dessert,
    price,
    icon: '🍽️',
    photo: suggestion.photo,
    theme: suggestion.location.toLowerCase().replace(/\s+/g, '-'),
  }

  store.menu.push(item)
  saveMenuState(store)
  suggestion.status = 'accepted'
  suggestion.menuItemId = item.id
  response.status(201).json(item)
}
