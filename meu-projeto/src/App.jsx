
import { useEffect, useMemo, useState } from 'react'
import './App.css'
import FeedPage from './pages/FeedPage'
import CreateFeed from './pages/CreateFeed'
import EditFeed from './pages/EditFeed'


function Link({ to, className = '', children }) {
  return <a href={to} className={className}>{children}</a>
}

function NavLink({ to, end = false, className = '', children }) {
  const path = window.location.pathname
  const active = end ? path === to : path === to || (to !== '/' && path.startsWith(to))
  return <a href={to} className={`${className} ${active ? 'active' : ''}`.trim()}>{children}</a>
}

const produtosIniciais = [
  { id: 1, nome: 'Cimento CP II', descricao: 'Saco 50kg, alta resistência', preco: 32.90, imagem: 'https://joli.vtexassets.com/arquivos/ids/658021-800-800?v=638443116578270000&width=800&height=800&aspect=true', categoria: 'Cimento' },
  { id: 2, nome: 'Tijolo Cerâmico', descricao: 'Bloco 6 furos 9x19x19cm', preco: 0.85, imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc6d4FIBRebmn2pspxySIsax41voWQc3NqvwRIZ94jtemJE_HKQ7Fu1W4&s=10', categoria: 'Alvenaria' },
  { id: 3, nome: 'Areia Média', descricao: 'Lavada e peneirada', preco: 120.00, imagem: 'https://cdn.awsli.com.br/800x800/1951/1951423/produto/102599382/91759d3aa2.jpg', categoria: 'Areia e pedra' },
  { id: 4, nome: 'Ferro CA-50 10mm', descricao: 'Barra 12m', preco: 45.50, imagem: 'https://cdn.awsli.com.br/2500x2500/2405/2405461/produto/368473175/perfis-para-formas--3--h7nbqrbzg5.png', categoria: 'Ferragens' },
]

const lerStorage = (chave, padrao) => {
  try {
    const valor = localStorage.getItem(chave)
    return valor ? JSON.parse(valor) : padrao
  } catch {
    return padrao
  }
}
const moeda = (valor) => Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function Cabecalho({ quantidade }) {
  const location = { pathname: window.location.pathname }
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <Link to="/" className="marca">
          <span className="marca-icone">⌂</span>
          <span><strong>ConstruFácil</strong><small>Seu parceiro na obra</small></span>
        </Link>
        <nav className="menu">
          <NavLink to="/" end>Início</NavLink>
          <a href={location.pathname === '/' ? '#produtos' : '/#produtos'}>Produtos</a>
          <a href={location.pathname === '/' ? '#sobre' : '/#sobre'}>Sobre nós</a>
          <a href={location.pathname === '/' ? '#contato' : '/#contato'}>Contato</a>
          <NavLink className="link-carrinho" to="/carrinho">Carrinho <span>{quantidade}</span></NavLink>
          <NavLink to="/cadastro">Criar conta</NavLink><NavLink className="link-admin" to="/login">Área admin</NavLink>
        </nav>
      </div>
    </header>
  )
}

function Rodape() {
  return <footer className="rodape"><div className="container"><strong>ConstruFácil</strong><p>Qualidade, preço justo e parceria em cada etapa da sua obra.</p><small>© 2026 ConstruFácil - Todos os direitos reservados</small></div></footer>
}

function Inicio({ produtos, adicionar }) {
  const [busca, setBusca] = useState('')
  const filtrados = useMemo(() => produtos.filter((p) => `${p.nome} ${p.descricao} ${p.categoria || ''}`.toLowerCase().includes(busca.toLowerCase())), [produtos, busca])
  return (
    <>
      <section className="banner">
        <div className="container banner-conteudo">
          <span className="selo">TUDO PARA SUA OBRA</span>
          <h1>Construir ficou <em>mais fácil.</em></h1>
          <p>Materiais de qualidade, preço justo e atendimento para acompanhar você do começo ao fim da obra.</p>
          <a className="botao botao-claro" href="#produtos">Ver produtos <span>→</span></a>
        </div>
      </section>
      <section className="beneficios container">
        <div><span>✓</span><p><strong>Qualidade garantida</strong><small>Produtos selecionados</small></p></div>
        <div><span>⌁</span><p><strong>Entrega na região</strong><small>Consulte as condições</small></p></div>
        <div><span>♡</span><p><strong>Atendimento próximo</strong><small>Conte com nossa equipe</small></p></div>
      </section>
      <section className="secao container" id="produtos">
        <div className="cabecalho-secao"><div><span className="sobretitulo">NOSSO CATÁLOGO</span><h2>Materiais para sua obra</h2><p>Encontre o que você precisa para construir e reformar.</p></div><label className="busca"><span>⌕</span><input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar produto..." /></label></div>
        {filtrados.length ? <div className="grade-produtos">{filtrados.map((produto) => <article className="card-produto" key={produto.id}><div className="imagem-produto"><img src={produto.imagem} alt={produto.nome} onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x400?text=Produto' }} /><span>{produto.categoria || 'Material de construção'}</span></div><div className="produto-info"><h3>{produto.nome}</h3><p>{produto.descricao}</p><div className="produto-rodape"><strong>{moeda(produto.preco)}</strong><button className="botao-adicionar" onClick={() => adicionar(produto)}>Adicionar <span>＋</span></button></div></div></article>)}</div> : <p className="aviso-vazio">Nenhum produto encontrado.</p>}
      </section>
      <section className="sobre" id="sobre"><div className="container sobre-conteudo"><div><span className="sobretitulo">QUEM SOMOS</span><h2>Construindo confiança junto com você.</h2><p>Estamos aqui para facilitar sua construção ou reforma com materiais de qualidade, atendimento próximo e soluções para diferentes etapas da sua obra.</p><a className="link-texto" href="#contato">Fale com a nossa equipe →</a></div><div className="sobre-imagem"><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85" alt="Projeto de construção" /></div></div></section>
      <section className="contato" id="contato"><div className="container"><span className="sobretitulo">ESTAMOS AQUI PARA AJUDAR</span><h2>Vamos tirar seu projeto do papel?</h2><div className="contato-grid"><p><strong>Endereço</strong>Rua das Obras, 456 - Centro, Florianópolis/SC</p><p><strong>Telefone</strong>(48) 3333-1234 | WhatsApp: (48) 99999-1234</p><p><strong>Horário</strong>Seg-Sex: 7h às 18h | Sáb: 7h às 12h</p><p><strong>E-mail</strong>contato@construfacil.com.br</p></div></div></section>
    </>
  )
}

function Carrinho({ carrinho, alterarQuantidade, remover }) {
  const total = carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0)
  return <main className="pagina container"><div className="titulo-pagina"><span className="sobretitulo">SEU PEDIDO</span><h1>Carrinho de compras</h1><p>Confira os produtos antes de continuar.</p></div>{carrinho.length === 0 ? <div className="vazio"><span>🛒</span><h2>Seu carrinho está vazio</h2><p>Adicione alguns materiais para começar seu pedido.</p><Link className="botao" to="/">Ver produtos</Link></div> : <div className="layout-carrinho"><div className="lista-carrinho">{carrinho.map((item) => <article className="item-carrinho" key={item.id}><img src={item.imagem} alt={item.nome} onError={(e) => { e.currentTarget.src = 'https://placehold.co/160x160?text=Produto' }} /><div className="item-dados"><h3>{item.nome}</h3><p>{item.descricao}</p><strong>{moeda(item.preco)}</strong></div><div className="controle-qtd"><button onClick={() => alterarQuantidade(item.id, -1)} aria-label="Diminuir quantidade">−</button><span>{item.quantidade}</span><button onClick={() => alterarQuantidade(item.id, 1)} aria-label="Aumentar quantidade">＋</button></div><button className="remover" onClick={() => remover(item.id)}>Remover</button></article>)}</div><aside className="resumo"><h2>Resumo do pedido</h2><div><span>Subtotal</span><strong>{moeda(total)}</strong></div><div><span>Entrega</span><small>A combinar</small></div><hr /><div className="total"><span>Total</span><strong>{moeda(total)}</strong></div><button className="botao botao-largo" onClick={() => alert('Pedido demonstrativo. Entre em contato com a loja para combinar o pagamento e a entrega.')}>Finalizar pedido</button><Link className="continuar" to="/">← Continuar comprando</Link></aside></div>}</main>
}

function Login({ aoEntrar }) {
  const [usuario, setUsuario] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  return <main className="pagina pagina-autenticacao"><form className="formulario" onSubmit={(e) => { e.preventDefault(); if (usuario.trim() === 'victor' && senha === 'constru123') aoEntrar(); else setErro('Usuário ou senha incorretos.') }}><span className="sobretitulo">ÁREA RESTRITA</span><h1>Acesso do administrador</h1><p>Entre para gerenciar os produtos da loja.</p><label>Usuário<input value={usuario} onChange={(e) => setUsuario(e.target.value)} required /></label><label>Senha<input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required /></label>{erro && <p className="mensagem-erro">{erro}</p>}<button className="botao botao-largo">Entrar</button><Link className="continuar" to="/">← Voltar para a loja</Link><small className="nota-demo">Acesso demonstrativo: usuário <b>victor</b> e senha <b>constru123</b>.</small></form></main>
}

function Admin({ produtos, salvar, excluir, sair }) {
  const vazio = { nome: '', descricao: '', preco: '', imagem: '', categoria: '' }
  const [form, setForm] = useState(vazio)
  const [editando, setEditando] = useState(null)
  const [erro, setErro] = useState('')
  const atualizar = (campo, valor) => setForm((atual) => ({ ...atual, [campo]: valor }))
  const enviar = (e) => {
    e.preventDefault()
    const preco = Number(form.preco)
    if (!form.nome.trim() || !form.descricao.trim() || !form.imagem.trim() || !Number.isFinite(preco) || preco <= 0) {
      setErro('Preencha todos os campos e informe um preço maior que zero.')
      return
    }
    salvar({ ...form, preco, id: editando ?? Date.now() })
    setForm(vazio); setEditando(null); setErro('')
  }
  const editar = (produto) => { setForm({ ...produto, preco: String(produto.preco) }); setEditando(produto.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <main className="pagina container"><div className="titulo-pagina"><span className="sobretitulo">GESTÃO DA LOJA</span><h1>Painel administrativo</h1><p>Cadastre, edite e organize os produtos da ConstruFácil.</p></div><section className="painel"><form className="form-admin" onSubmit={enviar}><h2>{editando ? 'Editar produto' : 'Cadastrar novo produto'}</h2><div className="campos-admin"><label>Nome do produto<input value={form.nome} onChange={(e) => atualizar('nome', e.target.value)} required /></label><label>Categoria<input value={form.categoria} onChange={(e) => atualizar('categoria', e.target.value)} placeholder="Ex.: Ferragens" /></label><label className="campo-amplo">Descrição<input value={form.descricao} onChange={(e) => atualizar('descricao', e.target.value)} required /></label><label>Preço (R$)<input type="number" min="0.01" step="0.01" value={form.preco} onChange={(e) => atualizar('preco', e.target.value)} required /></label><label className="campo-amplo">Link da imagem<input type="url" value={form.imagem} onChange={(e) => atualizar('imagem', e.target.value)} placeholder="https://..." required /></label></div>{erro && <p className="mensagem-erro">{erro}</p>}<div className="acoes-form"><button className="botao">{editando ? 'Salvar alterações' : 'Cadastrar produto'}</button>{editando && <button type="button" className="botao-secundario" onClick={() => { setForm(vazio); setEditando(null); setErro('') }}>Cancelar edição</button>}</div></form><div className="lista-admin"><div className="lista-admin-titulo"><h2>Produtos cadastrados</h2><span>{produtos.length} produto(s)</span></div>{produtos.map((produto) => <article className="admin-item" key={produto.id}><img src={produto.imagem} alt="" onError={(e) => { e.currentTarget.src = 'https://placehold.co/80x80?text=Produto' }} /><div><strong>{produto.nome}</strong><small>{produto.descricao}</small><b>{moeda(produto.preco)}</b></div><div className="admin-acoes"><button onClick={() => editar(produto)}>Editar</button><button className="excluir" onClick={() => { if (window.confirm(`Excluir ${produto.nome}?`)) excluir(produto.id) }}>Excluir</button></div></article>)}</div></section><button className="botao-sair" onClick={sair}>Sair da administração</button></main>
}

function Cadastro() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState(false)
  const cadastrar = (e) => {
    e.preventDefault()
    const usuarios = lerStorage('usuarios', [])
    if (usuarios.some((u) => u.email === email.trim())) { setErro(true); setMensagem('Este e-mail já está cadastrado.'); return }
    localStorage.setItem('usuarios', JSON.stringify([...usuarios, { email: email.trim(), senha }]))
    setErro(false); setMensagem('Cadastro realizado com sucesso!')
    setEmail(''); setSenha('')
  }
  return <main className="pagina pagina-autenticacao"><form className="formulario" onSubmit={cadastrar}><span className="sobretitulo">BEM-VINDO À CONSTRU FÁCIL</span><h1>Crie sua conta</h1><p>Cadastre-se para acompanhar sua experiência na loja.</p><label>E-mail<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label><label>Senha<input type="password" minLength="6" value={senha} onChange={(e) => setSenha(e.target.value)} required /></label>{mensagem && <p className={erro ? 'mensagem-erro' : 'mensagem-sucesso'}>{mensagem}</p>}<button className="botao botao-largo">Cadastrar</button><Link className="continuar" to="/">← Voltar para a loja</Link></form></main>
}

function ConteudoApp() {
  const [produtos, setProdutos] = useState(() => {
    const salvos = lerStorage('produtos', produtosIniciais)
    return Array.isArray(salvos) ? salvos.map((produto, indice) => ({ ...produto, id: produto.id ?? indice + 1 })) : produtosIniciais
  })
  const [carrinho, setCarrinho] = useState(() => {
    const salvos = lerStorage('carrinho', [])
    return Array.isArray(salvos) ? salvos.map((item, indice) => ({ ...item, id: item.id ?? (item.indiceProduto != null ? item.indiceProduto + 1 : Date.now() + indice) })) : []
  })
  const [logado, setLogado] = useState(() => localStorage.getItem('logado') === 'sim')
  const navigate = (path) => { window.location.href = path }
  useEffect(() => { localStorage.setItem('produtos', JSON.stringify(produtos)) }, [produtos])
  useEffect(() => { localStorage.setItem('carrinho', JSON.stringify(carrinho)) }, [carrinho])
  const quantidade = carrinho.reduce((soma, item) => soma + item.quantidade, 0)
  const adicionar = (produto) => setCarrinho((atual) => {
    const existente = atual.find((item) => item.id === produto.id)
    return existente ? atual.map((item) => item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item) : [...atual, { ...produto, quantidade: 1 }]
  })
  const alterarQuantidade = (id, delta) => setCarrinho((atual) => atual.map((item) => item.id === id ? { ...item, quantidade: item.quantidade + delta } : item).filter((item) => item.quantidade > 0))
  const remover = (id) => setCarrinho((atual) => atual.filter((item) => item.id !== id))
  const salvar = (produto) => setProdutos((atual) => atual.some((item) => item.id === produto.id) ? atual.map((item) => item.id === produto.id ? produto : item) : [...atual, produto])
  const entrar = () => { localStorage.setItem('logado', 'sim'); setLogado(true); navigate('/admin') }
  const sair = () => { localStorage.removeItem('logado'); setLogado(false); navigate('/') }
  const caminho = window.location.pathname
  let pagina = <Inicio produtos={produtos} adicionar={adicionar} />
  if (caminho === '/feed') pagina = <FeedPage />
  if (caminho === '/criar-feed') pagina = <CreateFeed />
  if (caminho === '/editar-feed') pagina = <EditFeed />
  if (caminho === '/carrinho') pagina = <Carrinho carrinho={carrinho} alterarQuantidade={alterarQuantidade} remover={remover} />
  if (caminho === '/login') pagina = <Login aoEntrar={entrar} />
  if (caminho === '/cadastro') pagina = <Cadastro />
  if (caminho === '/admin') pagina = logado ? <Admin produtos={produtos} salvar={salvar} excluir={(id) => setProdutos((atual) => atual.filter((p) => p.id !== id))} sair={sair} /> : <Login aoEntrar={entrar} />
  return <><Cabecalho quantidade={quantidade} />{pagina}<Rodape /></>
}

export default function App() {
  return <ConteudoApp />
}


