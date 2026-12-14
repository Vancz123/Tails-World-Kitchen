import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import tailsCookingImage from '../assets/tails-cooking.png'
import { StatusButton } from '../components/StatusButton'

export function HomePage({
  title = 'Uma aventura gastronómica à volta do mundo!',
  features = [
    { label: '9 locais', text: 'Menus de todo o mundo' },
    { label: '3 etapas', text: 'Entrada, principal e sobremesa' },
    { label: 'Pedidos reais', text: 'Acompanha a preparação' },
  ],
  chefNote = 'Para além de engenheiro, também sei cozinhar!',
}) {
  const navigate = useNavigate()

  return (
    <section className="home-page">
      <div className="home-overview">
        <span className="eyebrow">Tails World Kitchen</span>
        <h1>{title}</h1>
        <p>
          Descobre menus inspirados nos locais de Sonic Unleashed, com entradas,
          pratos principais e sobremesas criados pelo Tails.
        </p>
        <div className="home-feature-grid">
          {features.map((feature) => (
            <div key={feature.label}>
              <strong>{feature.label}</strong>
              <span>{feature.text}</span>
            </div>
          ))}
        </div>
        <div className="home-actions">
          <StatusButton
            tone="primary"
            label="Ver o menu"
            onClick={() => navigate('/consumer')}
          />
          <button
            className="btn btn-outline-primary btn-lg"
            onClick={() => navigate('/register')}
          >
            Quero comer aqui — Registar
          </button>
          <button
            className="btn btn-link"
            onClick={() => navigate('/login')}
          >
            Já tenho conta — Login
          </button>
        </div>
      </div>
      <div className="home-visual">
        <img
          className="home-image"
          src={tailsCookingImage}
          alt="Tails a cozinhar no restaurante"
        />
        <div className="home-chef-note">
          <strong>{chefNote}</strong>
          <span>Bem-vindo ao Tails World Kitchen.</span>
        </div>
      </div>
    </section>
  )
}

HomePage.propTypes = {
  title: PropTypes.string,
  features: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
    }),
  ),
  chefNote: PropTypes.string,
}
