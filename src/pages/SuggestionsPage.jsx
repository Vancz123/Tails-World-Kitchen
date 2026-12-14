import { useEffect, useState } from 'react'
import tailsFoodPlaceholder from '../assets/tails-food-placeholder.png'
import PropTypes from 'prop-types'
import { AlertMessage } from '../components/AlertMessage'
import { DishList } from '../components/DishList'
import { SuggestionCard } from '../components/SuggestionCard'
import { StatusButton } from '../components/StatusButton'
import { apiRequest } from '../services/api'

const readPhoto = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Não foi possível ler a foto.'))
    reader.readAsDataURL(file)
  })

export function SuggestionsPage({ defaultLocation = 'Apotos', maxPhotoMb = 4 }) {
  const [name, setName] = useState('')
  const [location, setLocation] = useState(defaultLocation)
  const [customLocation, setCustomLocation] = useState('')
  const [description, setDescription] = useState('')
  const [starter, setStarter] = useState('')
  const [main, setMain] = useState('')
  const [dessert, setDessert] = useState('')
  const [photo, setPhoto] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [locations, setLocations] = useState([])

  const loadSuggestions = () =>
    apiRequest('/suggestions')
      .then(setSuggestions)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadSuggestions()
    apiRequest('/locations')
      .then(setLocations)
      .catch((requestError) => setError(requestError.message))
  }, [])

  const selectPhoto = async (event) => {
    const file = event.target.files?.[0]
    setError('')
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Escolhe um ficheiro de imagem.')
      return
    }
    if (file.size > maxPhotoMb * 1024 * 1024) {
      setError(`A foto deve ter no máximo ${maxPhotoMb} MB.`)
      return
    }

    try {
      setPhoto(await readPhoto(file))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const resetForm = () => {
    setName('')
    setLocation(defaultLocation)
    setCustomLocation('')
    setDescription('')
    setStarter('')
    setMain('')
    setDessert('')
    setPhoto('')
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)

    try {
      await apiRequest('/suggestions', {
        method: 'POST',
        body: JSON.stringify({
          name,
          location: location === 'Outro' ? customLocation : location,
          description,
          starter,
          main,
          dessert,
          photo,
        }),
      })
      resetForm()
      event.target.reset()
      await loadSuggestions()
      setNotice('Sugestão enviada para o menu!')
    } catch (requestError) {
      setError(requestError.message)
    }

    setLoading(false)
  }

  return (
    <section className="page suggestions-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Ideias para a cozinha</span>
          <h1>Sugestões para o menu</h1>
          <p>
            Todos podem sugerir um novo prato. Partilha o nome, a descrição e
            uma foto inspiradora.
          </p>
        </div>
      </div>

      <AlertMessage tone="danger" message={error} />
      <AlertMessage tone="success" message={notice} />

      <div className="suggestions-layout">
        <form className="suggestion-form" onSubmit={submit}>
          <h2>Enviar uma sugestão</h2>
          <div className="suggestion-form-grid">
            <label>
              Nome do prato
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </label>
            <label>
              Localização
              <select
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {locations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
                <option value="Outro">Outro local</option>
              </select>
            </label>
            {location === 'Outro' && (
              <label className="full-width">
                Novo local
                <input
                  value={customLocation}
                  onChange={(event) => setCustomLocation(event.target.value)}
                  placeholder="Escreve o nome do local"
                  required
                />
              </label>
            )}
            <label className="full-width">
              Descrição
              <textarea
                rows="4"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                required
              />
            </label>
            <label>
              Entrada
              <input
                value={starter}
                onChange={(event) => setStarter(event.target.value)}
                required
              />
            </label>
            <label>
              Prato principal
              <input
                value={main}
                onChange={(event) => setMain(event.target.value)}
                required
              />
            </label>
            <label>
              Sobremesa
              <input
                value={dessert}
                onChange={(event) => setDessert(event.target.value)}
                required
              />
            </label>
          </div>
          <label>
            Foto
            <input
              type="file"
              accept="image/*"
              onChange={selectPhoto}
              required
            />
          </label>
          <article className="suggestion-preview-card">
            <img
              src={photo || tailsFoodPlaceholder}
              alt={
                photo
                  ? 'Pré-visualização da comida'
                  : 'Placeholder de comida com o Tails'
              }
            />
            <div className="suggestion-preview-body">
              <span className="location-tag">Sugestão</span>
              <h3>{name || 'Nome do prato'}</h3>
              <p>{description || 'A descrição da sugestão aparece aqui.'}</p>
              <DishList starter={starter} main={main} dessert={dessert} />
            </div>
          </article>
          <StatusButton
            label={loading ? 'A enviar...' : 'Enviar sugestão'}
            disabled={loading || !photo}
          />
        </form>

        <div className="suggestion-list">
          <span className="eyebrow">Sugestões recebidas</span>
          <h2>
            {suggestions.length} ideia
            {suggestions.length !== 1 ? 's' : ''}
          </h2>
          {suggestions.length === 0 && (
            <p>Ainda não há sugestões. Sê o primeiro a enviar uma!</p>
          )}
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
            />
          ))}
        </div>
      </div>
    </section>
  )
}

SuggestionsPage.propTypes = {
  defaultLocation: PropTypes.string,
  maxPhotoMb: PropTypes.number,
}
