import { useNavigate } from 'react-router-dom'
import tailsCookingImage from '../assets/tails-cooking.png'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <section className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-code">404</span>
        <span className="eyebrow">Rota perdida na aventura</span>
        <h1>Ups! Esta cozinha não existe.</h1>
        <p>
          O Tails não encontrou o caminho. Volta à página inicial e continua
          a aventura gastronómica.
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Voltar ao início
        </button>
      </div>
      <img
        className="not-found-image"
        src={tailsCookingImage}
        alt="Tails a cozinhar"
      />
    </section>
  )
}
