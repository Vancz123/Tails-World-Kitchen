import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { AlertMessage } from '../components/AlertMessage'
import { SuggestionCard } from '../components/SuggestionCard'
import { StatusButton } from '../components/StatusButton'
import { apiRequest } from '../services/api'

export function ManagerSuggestionsPage({ emptyMessage }) {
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

      <AlertMessage tone="danger" message={error} />
      <AlertMessage tone="success" message={notice} />
      {suggestions.length === 0 && (
        <p>{emptyMessage || 'Ainda não existem sugestões para analisar.'}</p>
      )}

      <div className="suggestion-review-grid">
        {suggestions.map((suggestion) => (
          <SuggestionCard
            key={suggestion.id}
            photo={suggestion.photo}
            location={suggestion.location}
            name={suggestion.name}
            description={suggestion.description}
            starter={suggestion.starter}
            main={suggestion.main}
            dessert={suggestion.dessert}
          >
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
                <StatusButton
                  label="Adicionar ao menu"
                  onClick={() => addToMenu(suggestion)}
                />
              </div>
            )}
          </SuggestionCard>
        ))}
      </div>
    </section>
  )
}

ManagerSuggestionsPage.propTypes = {
  emptyMessage: PropTypes.string,
}
