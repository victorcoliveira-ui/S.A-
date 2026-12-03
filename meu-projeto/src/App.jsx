import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import {
  adicionarItem,
  alterarQuantidade as atualizarQuantidade,
  removerItem,
  calcularQuantidade,
  calcularTotal
} from './carrinho'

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
    setCarrinho((atual) => adicionarItem(atual, produto))
    setCarrinhoAberto(true)
  }

  function alterarQuantidade(id, variacao) {
    setCarrinho((atual) =>
      atualizarQuantidade(atual, id, variacao)
    )
  }

  function remover(id) {
    setCarrinho((atual) => removerItem(atual, id))
  }

  const quantidade = calcularQuantidade(carrinho)
  const total = calcularTotal(carrinho)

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
