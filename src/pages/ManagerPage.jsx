import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import { PageHeading } from '../components/PageHeading'

export function ManagerPage({ areas, title = 'Painel de gestão' }) {
  const navigate = useNavigate()

  const managerAreas =
    areas ||
    [
      {
        path: '/manager/users',
        title: 'Utilizadores',
        text: 'Criar contas e consultar nomes e papéis.',
      },
      {
        path: '/manager/menu',
        title: 'Área do gestor',
        text: 'Publicar menus, fotos, locais e preços.',
      },
      {
        path: '/manager/suggestions',
        title: 'Sugestões',
        text: 'Analisar sugestões e adicioná-las ao menu.',
      },
      {
        path: '/manager/orders',
        title: 'Pedidos',
        text: 'Acompanhar e atualizar pedidos dos consumidores.',
      },
    ]

  return (
    <section className="page manager-dashboard">
      <PageHeading
        eyebrow="Área do gestor"
        title={title}
        description="Escolhe a área que pretendes gerir."
      />
      <div className="manager-area-grid">
        {managerAreas.map((area) => (
          <button
            type="button"
            className="manager-area-card"
            key={area.path}
            onClick={() => navigate(area.path)}
          >
            <strong>{area.title}</strong>
            <span>{area.text}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

ManagerPage.propTypes = {
  areas: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      text: PropTypes.string.isRequired,
    }),
  ),
  title: PropTypes.string,
}
