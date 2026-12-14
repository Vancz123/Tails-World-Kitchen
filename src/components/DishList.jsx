import PropTypes from 'prop-types'

export function DishList({ starter, main, dessert, emptyLabel = '---' }) {
  return (
    <div className="dish-list">
      <span>Entrada: {starter || emptyLabel}</span>
      <span>Principal: {main || emptyLabel}</span>
      <span>Sobremesa: {dessert || emptyLabel}</span>
    </div>
  )
}

DishList.propTypes = {
  starter: PropTypes.string,
  main: PropTypes.string,
  dessert: PropTypes.string,
  emptyLabel: PropTypes.string,
}
