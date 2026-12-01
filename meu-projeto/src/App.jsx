
import { useMemo, useState } from 'react'
import './App.css'

const produtos = [
  {
    id: 1,
    nome: 'Cimento CP II',
    categoria: 'Cimento',
    descricao: 'Cimento de qualidade para construção e reformas.',
    preco: 39.90,
    imagem: 'https://copafer.vtexassets.com/arquivos/ids/157268/cimento-para-todas-as-obras-50kg-cpii-f-32-votoran_z3_638168925261115192.jpg?v=638742835664330000',
  },
  {
    id: 2,
    nome: 'Tijolo Cerâmico',
    categoria: 'Alvenaria',
    descricao: 'Tijolo resistente para construção de paredes.',
    preco: 1.20,
    imagem: 'https://guiamaispratico.com.br/storage/products/985/7621/8_Furos-2020-03-24-16-49-51-50816.jpg',
  },
  {
    id: 3,
    nome: 'Areia Média',
    categoria: 'Agregados',
    descricao: 'Areia indicada para diferentes etapas da obra.',
    preco: 120.00,
    imagem: 'https://telhanorte.vtexassets.com/arquivos/ids/1321684/2555611-Image-3.jpg?v=639071206681500000',
  },
  {
    id: 4,
    nome: 'Tinta Acrílica',
    categoria: 'Pintura',
    descricao: 'Tinta para acabamento e proteção de paredes.',
    preco: 189.90,
    imagem: 'https://images.tcdn.com.br/img/img_prod/645418/tinta_acrilica_toque_fosco_completo_branco_neve_suvinil_18l_3099_1_980e75cf0c5289681f82f1424d8702b5.jpg',
  },
  {
    id: 5,
    nome: 'Piso Cerâmico',
    categoria: 'Acabamento',
    descricao: 'Piso para renovar ambientes da sua casa.',
    preco: 49.90,
    imagem: 'https://images.tcdn.com.br/img/img_prod/1256793/piso_lef_57x57cm_brilhante_pulpis_bege_59200_2_30m_6986_2_471a0c5d43d41968e978c9b6d954e837.jpg',
  },
  {
    id: 6,
    nome: 'Argamassa AC-II',
    categoria: 'Cimento',
    descricao: 'Argamassa para assentamento de revestimentos.',
    preco: 32.90,
    imagem: 'https://images.tcdn.com.br/img/img_prod/1356546/quartzolit_argamassa_acii_interno_externo_cz_c_20kg_225_1_4302d78bad5100616e70037af13d8bf9.jpg',
  },
  {
    id: 7,
    nome: 'Bloco de Concreto',
    categoria: 'Alvenaria',
    descricao: 'Bloco resistente para obras e construções.',
    preco: 4.50,
    imagem: 'https://cms.construp.com.br/api/assets/webp/produto/QTcloh5KX4SxHTyzVnBrDod14ifAoenZ3ZgPupzG.png',
  },
  {
    id: 8,
    nome: 'Revestimento',
    categoria: 'Acabamento',
    descricao: 'Revestimento para deixar seu ambiente moderno.',
    preco: 59.90,
    imagem: 'https://images.tcdn.com.br/img/img_prod/759969/revestimento_marmore_cinza_34x60_cx_2_10_3545_1_9995cc3e69959f2caa3f283b2c948a9a.jpeg',
  },
]

function Cabecalho({ quantidade }) {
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
          <a href="#produtos">Produtos</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#contato">Contato</a>
          <a href="#produtos" className="link-carrinho">
            Carrinho <span>{quantidade}</span>
          </a>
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

          <a className="botao botao-claro" href="#produtos">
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

function Catalogo({ adicionar }) {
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

function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="container sobre-conteudo">
        <div>
          <span className="sobretitulo">QUEM SOMOS</span>

          <h2>Construindo confiança junto com você.</h2>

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
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

function Contato() {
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
  const [carrinho, setCarrinho] = useState([])

  function adicionar(produto) {
    setCarrinho((atual) => [...atual, produto])
  }

  const quantidade = carrinho.length

  return (
    <>
      <Cabecalho quantidade={quantidade} />

      <main>
        <Inicio />
        <Catalogo adicionar={adicionar} />
        <Sobre />
        <Contato />
      </main>

      <Rodape />
    </>
  )
}









