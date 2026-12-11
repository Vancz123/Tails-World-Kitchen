import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const databasePath = fileURLToPath(
  new URL('./menu-database.json', import.meta.url),
)

export const loadMenuState = ({ menu, locations, nextMenuId }) => {
  try {
    const saved = JSON.parse(readFileSync(databasePath, 'utf8'))
    return {
      menu: Array.isArray(saved.menu) ? saved.menu : menu,
      locations: Array.isArray(saved.locations)
        ? saved.locations
        : locations,
      nextMenuId:
        Number.isInteger(saved.nextMenuId) && saved.nextMenuId > 0
          ? saved.nextMenuId
          : nextMenuId,
    }
  } catch {
    return { menu, locations, nextMenuId }
  }
}

export const saveMenuState = ({ menu, locations, nextMenuId }) => {
  writeFileSync(
    databasePath,
    JSON.stringify({ menu, locations, nextMenuId }, null, 2),
    'utf8',
  )
}
