import { useMemo, useState } from 'react'
import { produtos } from '../produtos'

// Exibe o catálogo e permite pesquisar e filtrar os produtos.
export default function Catalogo({ adicionar }) {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todos')

  const categorias = [
    'Todos',
    'Cimento',
    'Alvenaria',
    'Agregados',
    'Pintura',
    'Acabamento',
  ]

  const produtosFiltrados = useMemo(() => {
    return produtos.filter((produto) => {
      const correspondeBusca = produto.nome
        .toLowerCase()
        .includes(busca.toLowerCase())

      const correspondeCategoria =
        categoria === 'Todos' || produto.categoria === categoria

      return correspondeBusca && correspondeCategoria
    })
  }, [busca, categoria])

  return (
    <section className="secao container" id="produtos">
      <div className="cabecalho-secao">
        <div>
          <span className="sobretitulo">NOSSO CATÁLOGO</span>
          <h2>Encontre tudo para sua obra</h2>
          <p>Produtos selecionados para construir e reformar.</p>
        </div>

        <label className="busca">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Pesquisar produto..."
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
            aria-label="Pesquisar produtos"
          />
        </label>
      </div>

      <div className="filtros" aria-label="Categorias de produtos">
        {categorias.map((item) => (
          <button
            key={item}
            type="button"
            className={categoria === item ? 'filtro ativo' : 'filtro'}
            onClick={() => setCategoria(item)}
            aria-pressed={categoria === item}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grade-produtos">
        {produtosFiltrados.map((produto) => (
          <article className="card-produto" key={produto.id}>
            <div className="imagem-produto">
              <img
                src={produto.imagem}
                alt={produto.nome}
                loading="lazy"
              />
              <span>{produto.categoria}</span>
            </div>

            <div className="produto-info">
              <h3>{produto.nome}</h3>
              <p>{produto.descricao}</p>

              <div className="produto-rodape">
                <strong>
                  {produto.preco.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </strong>

                <button
                  className="botao-adicionar"
                  type="button"
                  onClick={() => adicionar(produto)}
                >
                  + Adicionar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {produtosFiltrados.length === 0 && (
        <div className="aviso-vazio">
          <h3>Nenhum produto encontrado.</h3>
          <p>Tente pesquisar por outro nome ou categoria.</p>
        </div>
      )}
    </section>
  )
}

