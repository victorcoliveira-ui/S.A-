// Apresenta a loja e sua proposta de atendimento.
export default function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="container sobre-conteudo">
        <div>
          <span className="sobretitulo">QUEM SOMOS</span>

          <h2>Construindo confiança junto com você.</h2>

          <p>
            Estamos aqui para facilitar sua construção ou
            reforma com materiais de qualidade, atendimento
            próximo e soluções para diferentes etapas da sua obra.
          </p>

          <a className="link-texto" href="/contato">
            Fale com a nossa equipe →
          </a>
        </div>

        <div className="sobre-imagem">
          <img
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85"
            alt="Projeto de construção"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}


