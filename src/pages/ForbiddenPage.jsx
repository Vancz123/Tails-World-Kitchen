import { useNavigate } from 'react-router-dom'
import tailsCookingImage from '../assets/tails-cooking.png'

export function ForbiddenPage() {
  const navigate = useNavigate()

  return (
    <section className="not-found-page">
      <div className="not-found-card">
        <span className="not-found-code">403</span>
        <span className="eyebrow">Acesso reservado</span>
        <h1>Esta área não pertence ao teu papel.</h1>
        <p>
          O Tails bloqueou esta rota. Usa apenas as funções disponíveis para o
          teu tipo de conta.
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Voltar ao início
        </button>
      </div>
      <img
        className="not-found-image"
        src={tailsCookingImage}
        alt="Tails a proteger o restaurante"
      />
    </section>
  )
}
