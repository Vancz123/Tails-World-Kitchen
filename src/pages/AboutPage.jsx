import tailsChefImage from '../assets/tails-chef.png'

export function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-copy">
        <span className="eyebrow">Sobre o restaurante</span>
        <h1>Bem-vindo ao Tails World Kitchen!</h1>
        <p>
          Depois de tantas aventuras à volta do mundo, o Tails decidiu juntar
          duas das suas paixões: inventar soluções e criar refeições especiais.
          O nosso restaurante transforma os sabores das viagens em menus únicos.
        </p>
        <p>
          Cada prato representa um local diferente, com entradas, pratos
          principais e sobremesas inspirados nas culturas que encontramos.
          Aqui, todos podem escolher o menu, sugerir novas receitas e acompanhar
          o pedido até à entrega.
        </p>
        <div className="about-highlight">
          <strong>Para além de engenheiro, também sei cozinhar!</strong>
          <span>— Tails, chef e aventureiro</span>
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
