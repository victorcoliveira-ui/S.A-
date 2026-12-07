// Exibe o painel lateral com os produtos e o resumo da compra.
export default function Carrinho({ aberto, fechar, itens, alterarQuantidade, remover, total }) {
  if (!aberto) return null

  const moeda = (valor) =>
    valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })

  return (
    <div className="carrinho-overlay" onClick={fechar}>
      <aside
        className="carrinho-painel"
        role="dialog"
        aria-modal="true"
        aria-label="Meu carrinho"
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className="carrinho-topo">
          <div>
            <span className="sobretitulo">SUA COMPRA</span>
            <h2>Meu carrinho</h2>
          </div>
          <button type="button" className="carrinho-fechar" onClick={fechar} aria-label="Fechar carrinho">
            ×
          </button>
        </div>

        {itens.length === 0 ? (
          <div className="carrinho-vazio">
            <span>🛒</span>
            <h3>Seu carrinho está vazio</h3>
            <p>Adicione produtos para começar sua compra.</p>
            <button type="button" className="botao botao-largo" onClick={fechar}>
              Ver produtos
            </button>
          </div>
        ) : (
          <>
            <div className="carrinho-itens">
              {itens.map((item) => (
                <article className="carrinho-item" key={item.id}>
                  <img src={item.imagem} alt={item.nome} />
                  <div className="carrinho-item-info">
                    <h3>{item.nome}</h3>
                    <strong>{moeda(item.preco)}</strong>
                    <div className="carrinho-controles">
                      <button type="button" onClick={() => alterarQuantidade(item.id, -1)} aria-label={`Diminuir ${item.nome}`}>−</button>
                      <span>{item.quantidade}</span>
                      <button type="button" onClick={() => alterarQuantidade(item.id, 1)} aria-label={`Aumentar ${item.nome}`}>+</button>
                    </div>
                  </div>
                  <div className="carrinho-item-final">
                    <strong>{moeda(item.preco * item.quantidade)}</strong>
                    <button type="button" className="carrinho-remover" onClick={() => remover(item.id)}>
                      Remover
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="carrinho-resumo">
              <div>
                <span>Subtotal</span>
                <strong>{moeda(total)}</strong>
              </div>
              <div className="carrinho-total">
                <span>Total</span>
                <strong>{moeda(total)}</strong>
              </div>
              <button type="button" className="botao botao-largo" onClick={fechar}>
                Continuar comprando
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

