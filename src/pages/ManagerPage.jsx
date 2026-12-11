import { useNavigate } from 'react-router-dom'

const managerAreas = [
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

export function ManagerPage() {
  const navigate = useNavigate()

  return (
    <section className="page manager-dashboard">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Área do gestor</span>
          <h1>Painel de gestão</h1>
          <p>Escolhe a área que pretendes gerir.</p>
        </div>
      </div>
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
