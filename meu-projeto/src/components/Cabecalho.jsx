import { Link } from 'react-router-dom'

export default function Cabecalho({ quantidade, abrirCarrinho }) {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <Link to="/" className="marca">
          <span className="marca-icone">⌂</span>
          <span>
            <strong>ConstruFácil</strong>
            <small>Seu parceiro na obra</small>
          </span>
        </Link>

        <nav className="menu">
          <Link to="/">Início</Link>
          <Link to="/produtos">Produtos</Link>
          <Link to="/sobre">Sobre nós</Link>
          <Link to="/contato">Contato</Link>

          <button type="button" className="link-carrinho" onClick={abrirCarrinho}>
            Carrinho <span>{quantidade}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}
