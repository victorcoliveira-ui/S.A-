export function adicionarItem(carrinho, produto) {
  // Adiciona um produto ou aumenta sua quantidade se já estiver no carrinho.
if (
  !produto ||
  !Number.isFinite(produto.id) ||
  typeof produto.nome !== 'string' ||
  !produto.nome.trim() ||
  !Number.isFinite(produto.preco) ||
  produto.preco <= 0
) {
  return carrinho
}
  const existente = carrinho.find((item) => item.id === produto.id)

  if (existente) {
    return carrinho.map((item) =>
      item.id === produto.id
        ? { ...item, quantidade: item.quantidade + 1 }
        : item
    )
  }

  return [...carrinho, { ...produto, quantidade: 1 }]
}

// Altera a quantidade e remove o item caso ela chegue a zero.
export function alterarQuantidade(carrinho, id, variacao) {
  return carrinho
    .map((item) =>
      item.id === id
        ? { ...item, quantidade: item.quantidade + variacao }
        : item
    )
    .filter((item) => item.quantidade > 0)
}

// Remove um produto específico do carrinho.
export function removerItem(carrinho, id) {
  return carrinho.filter((item) => item.id !== id)
}

// Soma as quantidades de todos os produtos.
export function calcularQuantidade(carrinho) {
  return carrinho.reduce((soma, item) => soma + item.quantidade, 0)
}

// Calcula o valor total considerando preço e quantidade.
export function calcularTotal(carrinho) {
  return carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  )
}
