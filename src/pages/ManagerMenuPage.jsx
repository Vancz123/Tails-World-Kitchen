import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { menuPhotos } from '../data/menuPhotos'
import { apiRequest } from '../services/api'

const initialForm = {
  name: '',
  location: 'Spagonia',
  customLocation: '',
  description: '',
  starter: '',
  main: '',
  dessert: '',
  price: '',
  photo: '',
}

const readPhoto = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('Não foi possível ler a foto.'))
    reader.readAsDataURL(file)
  })

export function ManagerMenuPage({ heading = 'Publicar menu', maxPhotoMb = 4 }) {
  const [menu, setMenu] = useState([])
  const [locations, setLocations] = useState([])
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadMenu = () =>
    apiRequest('/menu')
      .then(setMenu)
      .catch((requestError) => setError(requestError.message))

  const loadLocations = () =>
    apiRequest('/locations')
      .then(setLocations)
      .catch((requestError) => setError(requestError.message))

  useEffect(() => {
    loadMenu()
    loadLocations()
  }, [])

  const update = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }))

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
      const photo = await readPhoto(file)
      setForm((current) => ({ ...current, photo }))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    const location =
      form.location === 'Outro' ? form.customLocation.trim() : form.location
    if (!location) {
      setError('Escreve o nome do novo local.')
      return
    }

    try {
      await apiRequest('/menu', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          location,
          price: Number(form.price),
        }),
      })
      setForm(initialForm)
      event.target.reset()
      await loadMenu()
      await loadLocations()
      setNotice('Novo menu publicado com sucesso.')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section className="page manager-menu-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Área do gestor</span>
          <h1>{heading}</h1>
          <p>Criar experiências completas com foto, local e preço.</p>
        </div>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      {notice && <div className="alert alert-success">{notice}</div>}

      <div className="manager-layout">
        <form className="manager-form" onSubmit={submit}>
          <h2>Nova experiência gastronómica</h2>
          <div className="form-grid">
            <label>
              Nome do menu
              <input value={form.name} onChange={update('name')} required />
            </label>
            <label>
              Localização
              <select value={form.location} onChange={update('location')}>
                {locations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
                <option value="Outro">Outro local</option>
              </select>
            </label>
            {form.location === 'Outro' && (
              <label className="full-width">
                Novo local
                <input
                  value={form.customLocation}
                  onChange={update('customLocation')}
                  required
                />
              </label>
            )}
            <label className="full-width">
              Descrição
              <input
                value={form.description}
                onChange={update('description')}
                required
              />
            </label>
            <label>
              Entrada
              <input value={form.starter} onChange={update('starter')} required />
            </label>
            <label>
              Prato principal
              <input value={form.main} onChange={update('main')} required />
            </label>
            <label>
              Sobremesa
              <input value={form.dessert} onChange={update('dessert')} required />
            </label>
            <label>
              Preço (€)
              <input
                type="number"
                min="1"
                step=".01"
                value={form.price}
                onChange={update('price')}
                required
              />
            </label>
            <label className="full-width">
              Foto do prato
              <input
                type="file"
                accept="image/*"
                onChange={selectPhoto}
                required
              />
            </label>
          </div>
          {form.photo && (
            <img
              className="manager-photo-preview"
              src={form.photo}
              alt="Pré-visualização do prato"
            />
          )}
          <button className="btn btn-primary">Publicar no menu</button>
        </form>

        <aside className="menu-summary">
          <span className="eyebrow">Menu atual</span>
          <h2>{menu.length} experiências disponíveis</h2>
          {menu.map((item) => (
            <div className="summary-item" key={item.id}>
              <img
                className="summary-photo"
                src={menuPhotos[item.photo] || item.photo}
                alt={item.name}
              />
              <div>
                <strong>{item.name}</strong>
                <small>
                  {item.location} · {item.price.toFixed(2)} €
                </small>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}

ManagerMenuPage.propTypes = {
  heading: PropTypes.string,
  maxPhotoMb: PropTypes.number,
}
