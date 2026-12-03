export function adicionarItem(carrinho, produto) {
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

export function alterarQuantidade(carrinho, id, variacao) {
  return carrinho
    .map((item) =>
      item.id === id
        ? { ...item, quantidade: item.quantidade + variacao }
        : item
    )
    .filter((item) => item.quantidade > 0)
}

export function removerItem(carrinho, id) {
  return carrinho.filter((item) => item.id !== id)
}

export function calcularQuantidade(carrinho) {
  return carrinho.reduce((soma, item) => soma + item.quantidade, 0)
}

export function calcularTotal(carrinho) {
  return carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  )
}
