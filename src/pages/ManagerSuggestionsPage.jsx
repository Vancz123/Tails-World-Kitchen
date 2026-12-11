import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'

export function ManagerSuggestionsPage() {
  const [suggestions, setSuggestions] = useState([])
  const [prices, setPrices] = useState({})
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadSuggestions = () =>
    apiRequest('/suggestions')
      .then(setSuggestions)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadSuggestions()
  }, [])

  const addToMenu = async (suggestion) => {
    const price = Number(prices[suggestion.id])
    if (!Number.isFinite(price) || price <= 0) {
      setError('Indica um preço válido.')
      return
    }

    setError('')
    setNotice('')
    try {
      await apiRequest(`/suggestions/${suggestion.id}/add-to-menu`, {
        method: 'POST',
        body: JSON.stringify({ price }),
      })
      await loadSuggestions()
      setNotice(`${suggestion.name} foi adicionado ao menu.`)
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section className="page manager-suggestions-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Área do gestor</span>
          <h1>Sugestões dos utilizadores</h1>
          <p>Define o preço e decide quais sugestões entram no menu.</p>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}
      {suggestions.length === 0 && (
        <p>Ainda não existem sugestões para analisar.</p>
      )}

      <div className="suggestion-review-grid">
        {suggestions.map((suggestion) => (
          <article className="suggestion-display-card" key={suggestion.id}>
            <img src={suggestion.photo} alt={suggestion.name} />
            <div className="suggestion-display-body">
              <span className="location-tag">
                {suggestion.location} · Sugestão
              </span>
              <h3>{suggestion.name}</h3>
              <p>{suggestion.description}</p>
              <div className="dish-list">
                <span>Entrada: {suggestion.starter}</span>
                <span>Principal: {suggestion.main}</span>
                <span>Sobremesa: {suggestion.dessert}</span>
              </div>
              {suggestion.status === 'accepted' ? (
                <span className="delivered-label">Já está no menu ✓</span>
              ) : (
                <div className="suggestion-review-actions">
                  <input
                    type="number"
                    min="1"
                    step=".01"
                    placeholder="Preço (€)"
                    value={prices[suggestion.id] || ''}
                    onChange={(event) =>
                      setPrices((current) => ({
                        ...current,
                        [suggestion.id]: event.target.value,
                      }))
                    }
                  />
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => addToMenu(suggestion)}
                  >
                    Adicionar ao menu
                  </button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
