// Apresenta as informações de atendimento e contato da loja.
export default function Contato() {
  return (
    <section className="contato" id="contato">
      <div className="container">
        <span className="sobretitulo">ESTAMOS AQUI PARA AJUDAR</span>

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
  )
}

