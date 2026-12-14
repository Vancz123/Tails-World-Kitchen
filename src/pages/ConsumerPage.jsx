import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import { useAuth } from '../auth/useAuth'
import { AlertMessage } from '../components/AlertMessage'
import { DishList } from '../components/DishList'
import { menuPhotos } from '../data/menuPhotos'
import { StatusButton } from '../components/StatusButton'
import { apiRequest } from '../services/api'

export function ConsumerPage({
  showLocations = true,
  heading = 'Escolhe o teu menu',
}) {
  const { session } = useAuth()
  const navigate = useNavigate()
  const [menu, setMenu] = useState([])
  const [location, setLocation] = useState('Todos')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiRequest('/menu')
      .then(setMenu)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  const locations = ['Todos', ...new Set(menu.map((item) => item.location))]
  const visibleMenu =
    location === 'Todos'
      ? menu
      : menu.filter((item) => item.location === location)

  const chooseMenu = async (item) => {
    if (!session) {
      navigate('/login')
      return
    }
    if (session.role !== 'consumer') {
      setError('Apenas contas de Consumidor podem criar pedidos.')
      return
    }
    setError('')
    setNotice('')
    try {
      await apiRequest('/orders', {
        method: 'POST',
        body: JSON.stringify({ items: [item.name] }),
      })
      setNotice(
        `${item.name} foi escolhido! Acompanha o pedido na espera do pedido.`,
      )
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section id="menu" className="page consumer-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Menu mundial</span>
          <h1>{heading}</h1>
          <p>Ao escolheres, o pedido é criado automaticamente.</p>
        </div>
      </div>

      <div className="location-tabs" hidden={!showLocations}>
        {locations.map((name) => (
          <button
            className={location === name ? 'active' : ''}
            key={name}
            onClick={() => setLocation(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <AlertMessage tone="danger" message={error} />
      <AlertMessage tone="success" message={notice} />
      {loading && <div className="loading">A preparar o menu...</div>}

      <div className="menu-grid">
        {visibleMenu.map((item) => (
          <article className="menu-card" key={item.id}>
            <img
              className="menu-photo"
              src={menuPhotos[item.photo] || item.photo}
              alt={`Imagem do jogo: ${item.location}`}
            />
            <div className="menu-card-body">
              <span className="location-tag">{item.location}</span>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <DishList
                starter={item.starter}
                main={item.main}
                dessert={item.dessert}
              />
              <div className="card-footer-row">
                <strong>{item.price.toFixed(2)} €</strong>
                <StatusButton
                  label="Escolher e pedir"
                  onClick={() => chooseMenu(item)}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

ConsumerPage.propTypes = {
  showLocations: PropTypes.bool,
  heading: PropTypes.string,
}
