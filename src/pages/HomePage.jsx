import { useNavigate } from 'react-router-dom'
import tailsCookingImage from '../assets/tails-cooking.png'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <section className="home-page">
      <div className="home-overview">
        <span className="eyebrow">Tails World Kitchen</span>
        <h1>Uma aventura gastronómica à volta do mundo!</h1>
        <p>
          Descobre menus inspirados nos locais de Sonic Unleashed, com entradas,
          pratos principais e sobremesas criados pelo Tails.
        </p>
        <div className="home-feature-grid">
          <div>
            <strong>9 locais</strong>
            <span>Menus de todo o mundo</span>
          </div>
          <div>
            <strong>3 etapas</strong>
            <span>Entrada, principal e sobremesa</span>
          </div>
          <div>
            <strong>Pedidos reais</strong>
            <span>Acompanha a preparação</span>
          </div>
        </div>
        <div className="home-actions">
          <button
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/consumer')}
          >
            Ver o menu
          </button>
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
          <strong>Para além de engenheiro, também sei cozinhar!</strong>
          <span>Bem-vindo ao Tails World Kitchen.</span>
        </div>
      </div>
    </section>
  )
}
