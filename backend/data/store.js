import { initialUsers, buildTestUsers } from './users.js'
import { loadMenuState } from './persistence.js'

const initialMenu = [
  ['Apotos', 'Brisa do Farol', 'Uma refeição fresca da costa.', 'Salada de tomate', 'Peixe grelhado com ervas', 'Gelado de limão', 12.9, 'apotos'],
  ['Mazuri', 'Savana Ardente', 'Uma refeição energética da savana.', 'Fruta tropical', 'Frango picante com milho', 'Bolo de coco', 13.5, 'mazuri'],
  ['Spagonia', 'Praça do Sol', 'Uma viagem mediterrânica cheia de sabor.', 'Minestrone', 'Caprese com pão tostado', 'Tiramisu', 14.9, 'spagonia'],
  ['Chun-nan', 'Lótus da Montanha', 'Sabores orientais leves e aromáticos.', 'Rolinhos de legumes', 'Pato com pepino', 'Bolinho de chá verde', 15.5, 'chun-nan'],
  ['Holoska', 'Aurora Polar', 'Uma refeição quente do norte.', 'Sopa de salmão', 'Salmão com queijo', 'Bolo de maçã', 16.5, 'holoska'],
  ['Shamar', 'Dunas de Especiarias', 'Sabores de mercado do deserto.', 'Hummus com pão', 'Falafel com molho tahini', 'Baklava', 13.9, 'shamar'],
  ['Empire City', 'Metropole Express', 'Uma refeição rápida da grande cidade.', 'Batatas crocantes', 'Bife com queijo', 'Cheesecake', 17.9, 'empire-city'],
  ['Adabat', 'Selva Tropical', 'Uma combinação tropical e vibrante.', 'Rolinhos de coco', 'Frango tropical', 'Mousse de manga', 14.5, 'adabat'],
  ['Eggmanland', 'Circuito de Cromo', 'Uma refeição ousada para a aventura final.', 'Anéis de cebola', 'Queijo com ovo', 'Bolo de chocolate', 18.9, 'eggmanland'],
].map(([location, name, description, starter, main, dessert, price, photo], index) => ({
  id: index + 1,
  name,
  location,
  description,
  starter,
  main,
  dessert,
  price,
  icon: '🍽️',
  photo,
  theme: location.toLowerCase().replace(/\s+/g, '-'),
}))

const initialLocations = [
  'Apotos',
  'Mazuri',
  'Spagonia',
  'Chun-nan',
  'Holoska',
  'Shamar',
  'Empire City',
  'Adabat',
  'Eggmanland',
  'Software Developer',
]

const persistentMenu = loadMenuState({
  menu: initialMenu,
  locations: initialLocations,
  nextMenuId: 10,
})

// Repõe sempre as contas de teste no arranque do servidor,
// mesmo que tenham sido apagadas ou alteradas em sessões anteriores.
export const restoreTestAccounts = () => {
  const testUsers = buildTestUsers()
  let restored = 0

  testUsers.forEach((testUser) => {
    const existing = store.users.find(
      (user) => user.email === testUser.email,
    )
    if (!existing) {
      store.users.push(testUser)
      restored += 1
    } else if (
      existing.passwordHash !== testUser.passwordHash ||
      existing.role !== testUser.role
    ) {
      existing.passwordHash = testUser.passwordHash
      existing.role = testUser.role
      restored += 1
    }
  })

  const nextId = Math.max(...store.users.map((user) => user.id), 0) + 1
  if (nextId > store.nextUserId) store.nextUserId = nextId

  return restored
}

export const store = {
  users: initialUsers.map((user) => ({ ...user })),
  sessions: new Map(),
  menu: persistentMenu.menu,
  orders: [],
  suggestions: [],
  locations: persistentMenu.locations,
  nextUserId: 4,
  nextMenuId: persistentMenu.nextMenuId,
  nextOrderId: 1,
  nextSuggestionId: 1,
}
