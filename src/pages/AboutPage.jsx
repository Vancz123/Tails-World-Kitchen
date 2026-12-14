import PropTypes from 'prop-types'
import tailsChefImage from '../assets/tails-chef.png'

export function AboutPage({
  title = 'Bem-vindo ao Tails World Kitchen!',
  paragraphs = [
    'Depois de tantas aventuras à volta do mundo, o Tails decidiu juntar duas das suas paixões: inventar soluções e criar refeições especiais. O nosso restaurante transforma os sabores das viagens em menus únicos.',
    'Cada prato representa um local diferente, com entradas, pratos principais e sobremesas inspirados nas culturas que encontramos. Aqui, todos podem escolher o menu, sugerir novas receitas e acompanhar o pedido até à entrega.',
  ],
  chefQuote = 'Para além de engenheiro, também sei cozinhar!',
  chefAuthor = '— Tails, chef e aventureiro',
}) {
  return (
    <section className="about-page">
      <div className="about-copy">
        <span className="eyebrow">Sobre o restaurante</span>
        <h1>{title}</h1>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <div className="about-highlight">
          <strong>{chefQuote}</strong>
          <span>{chefAuthor}</span>
        </div>
      </div>
      <img
        className="about-image"
        src={tailsChefImage}
        alt="Tails vestido de chefe"
      />
    </section>
  )
}

AboutPage.propTypes = {
  title: PropTypes.string,
  paragraphs: PropTypes.arrayOf(PropTypes.string),
  chefQuote: PropTypes.string,
  chefAuthor: PropTypes.string,
}
