import './App.css'

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <a href="#inicio" className="marca">
          <span className="marca-icone">⌂</span>
          <span>
            <strong>ConstruFácil</strong>
            <small>Seu parceiro na obra</small>
          </span>
        </a>

        <nav className="menu">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  )
}

function Inicio() {
  return (
    <>
      <section className="banner" id="inicio">
        <div className="container banner-conteudo">
          <span className="selo">TUDO PARA SUA OBRA</span>

          <h1>
            Construir ficou <em>mais fácil.</em>
          </h1>

          <p>
            Materiais de qualidade, preço justo e atendimento
            para acompanhar você do começo ao fim da obra.
          </p>

          <a className="botao botao-claro" href="#sobre">
            Conheça nossa loja <span>→</span>
          </a>
        </div>
      </section>

      <section className="beneficios container">
        <div>
          <span>✓</span>
          <p>
            <strong>Qualidade garantida</strong>
            <small>Produtos selecionados</small>
          </p>
        </div>

        <div>
          <span>⌁</span>
          <p>
            <strong>Entrega na região</strong>
            <small>Consulte as condições</small>
          </p>
        </div>

        <div>
          <span>♡</span>
          <p>
            <strong>Atendimento próximo</strong>
            <small>Conte com nossa equipe</small>
          </p>
        </div>
      </section>

      <section className="sobre" id="sobre">
        <div className="container sobre-conteudo">
          <div>
            <span className="sobretitulo">QUEM SOMOS</span>

            <h2>
              Construindo confiança junto com você.
            </h2>

            <p>
              Estamos aqui para facilitar sua construção ou
              reforma com materiais de qualidade, atendimento
              próximo e soluções para diferentes etapas da sua obra.
            </p>

            <a className="link-texto" href="#contato">
              Fale com a nossa equipe →
            </a>
          </div>

          <div className="sobre-imagem">
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85"
              alt="Projeto de construção"
            />
          </div>
        </div>
      </section>

      <section className="contato" id="contato">
        <div className="container">
          <span className="sobretitulo">
            ESTAMOS AQUI PARA AJUDAR
          </span>

          <h2>Vamos tirar seu projeto do papel?</h2>

          <div className="contato-grid">
            <p>
              <strong>Materiais</strong>
              Tudo o que você precisa para sua construção.
            </p>

            <p>
              <strong>Atendimento</strong>
              Orientação para ajudar na sua escolha.
            </p>

            <p>
              <strong>Entrega</strong>
              Consulte as condições para sua região.
            </p>

            <p>
              <strong>Orçamentos</strong>
              Planeje sua obra com mais facilidade.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <strong>ConstruFácil</strong>

        <p>
          Qualidade, preço justo e parceria em cada etapa da sua obra.
        </p>

        <small>
          © 2026 ConstruFácil - Todos os direitos reservados
        </small>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Cabecalho />

      <main>
        <Inicio />
      </main>

      <Rodape />
    </>
  )
}
