// Apresenta o banner principal e os benefícios da loja.
export default function Inicio() {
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

          <a className="botao botao-claro" href="/produtos">
            Conheça nossos produtos <span>→</span>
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
    </>
  )
}


