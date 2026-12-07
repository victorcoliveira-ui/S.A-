import { describe, it, expect } from 'vitest'
import {
  adicionarItem,
  alterarQuantidade,
  removerItem,
  calcularQuantidade,
  calcularTotal
} from './carrinho'

const produto = {
  id: 1,
  nome: 'Cimento CP II',
  preco: 39.90
}

describe('Funções do carrinho', () => {
  it('deve adicionar um produto ao carrinho', () => {
    const resultado = adicionarItem([], produto)

    expect(resultado).toHaveLength(1)
    expect(resultado[0].quantidade).toBe(1)
  })

  it('deve aumentar a quantidade de um produto já existente', () => {
    const carrinho = [{ ...produto, quantidade: 1 }]
    const resultado = adicionarItem(carrinho, produto)

    expect(resultado[0].quantidade).toBe(2)
  })

  it('deve diminuir a quantidade de um produto', () => {
    const carrinho = [{ ...produto, quantidade: 2 }]
    const resultado = alterarQuantidade(carrinho, 1, -1)

    expect(resultado[0].quantidade).toBe(1)
  })

  it('deve remover o produto quando a quantidade chegar a zero', () => {
    const carrinho = [{ ...produto, quantidade: 1 }]
    const resultado = alterarQuantidade(carrinho, 1, -1)

    expect(resultado).toHaveLength(0)
  })

  it('deve remover um produto do carrinho', () => {
    const carrinho = [{ ...produto, quantidade: 1 }]
    const resultado = removerItem(carrinho, 1)

    expect(resultado).toHaveLength(0)
  })

  it('deve calcular a quantidade total de produtos', () => {
    const carrinho = [
      { ...produto, quantidade: 2 },
      { id: 2, nome: 'Tijolo', preco: 1.20, quantidade: 3 }
    ]

    expect(calcularQuantidade(carrinho)).toBe(5)
  })

  it('deve calcular o valor total do carrinho', () => {
    const carrinho = [
      { ...produto, quantidade: 2 },
      { id: 2, nome: 'Tijolo', preco: 1.20, quantidade: 3 }
    ]

       expect(calcularTotal(carrinho)).toBeCloseTo(83.40)
  })

  it('não deve adicionar um produto inválido', () => {
    const resultado = adicionarItem([], null)

    expect(resultado).toHaveLength(0)
  })

  it('não deve adicionar um produto sem nome', () => {
    const produtoInvalido = { id: 2, nome: '', preco: 10 }
    const resultado = adicionarItem([], produtoInvalido)

    expect(resultado).toHaveLength(0)
  })

  it('não deve adicionar um produto com preço inválido', () => {
    const produtoInvalido = { id: 2, nome: 'Tijolo', preco: -5 }
    const resultado = adicionarItem([], produtoInvalido)

    expect(resultado).toHaveLength(0)
  })
})