import PropTypes from 'prop-types'
import { DishList } from './DishList'

export function SuggestionCard({
  photo,
  photoAlt,
  location,
  name,
  description,
  starter,
  main,
  dessert,
  tag = 'Sugestão',
  children,
}) {
  return (
    <article className="suggestion-display-card">
      <img src={photo} alt={photoAlt || name} />
      <div className="suggestion-display-body">
        <span className="location-tag">
          {location} · {tag}
        </span>
        <h3>{name}</h3>
        <p>{description}</p>
        <DishList starter={starter} main={main} dessert={dessert} />
        {children}
      </div>
    </article>
  )
}

SuggestionCard.propTypes = {
  photo: PropTypes.string.isRequired,
  photoAlt: PropTypes.string,
  location: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  starter: PropTypes.string.isRequired,
  main: PropTypes.string.isRequired,
  dessert: PropTypes.string.isRequired,
  tag: PropTypes.string,
  children: PropTypes.node,
}
