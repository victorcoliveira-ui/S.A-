import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import Cabecalho from './components/Cabecalho'
import Carrinho from './components/Carrinho'
import Rodape from './components/Rodape'

import Inicio from './pages/Inicio'
import Catalogo from './pages/Catalogo'
import Sobre from './pages/Sobre'
import Contato from './pages/Contato'

export default function App() {
  const [carrinho, setCarrinho] = useState([])
  const [carrinhoAberto, setCarrinhoAberto] = useState(false)

  function adicionar(produto) {
    setCarrinho((atual) => {
      const existente = atual.find((item) => item.id === produto.id)

      if (existente) {
        return atual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }

      return [...atual, { ...produto, quantidade: 1 }]
    })

    setCarrinhoAberto(true)
  }

  function alterarQuantidade(id, variacao) {
    setCarrinho((atual) =>
      atual
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade + variacao }
            : item
        )
        .filter((item) => item.quantidade > 0)
    )
  }

  function remover(id) {
    setCarrinho((atual) => atual.filter((item) => item.id !== id))
  }

  const quantidade = carrinho.reduce(
    (soma, item) => soma + item.quantidade,
    0
  )

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  )

  return (
    <BrowserRouter>
      <Cabecalho
        quantidade={quantidade}
        abrirCarrinho={() => setCarrinhoAberto(true)}
      />

      <Carrinho
        aberto={carrinhoAberto}
        fechar={() => setCarrinhoAberto(false)}
        itens={carrinho}
        alterarQuantidade={alterarQuantidade}
        remover={remover}
        total={total}
      />

      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/produtos" element={<Catalogo adicionar={adicionar} />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </main>

      <Rodape />
    </BrowserRouter>
  )
}
