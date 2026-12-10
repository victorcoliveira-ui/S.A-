import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listarPublicacoes } from '../database/db'
import Feed from '../components/Feed'

// Página de publicações da ConstruFácil.
export default function FeedPage() {
  const [publicacoes, setPublicacoes] = useState([])
  const [erro, setErro] = useState('')

  const carregarPublicacoes = useCallback(async () => {
    try {
      const dados = await listarPublicacoes()
      setPublicacoes(dados)
      setErro('')
    } catch {
      setErro('Não foi possível carregar as publicações.')
    }
  }, [])

  useEffect(() => {
    let ativo = true

    listarPublicacoes()
      .then((dados) => {
        if (ativo) {
          setPublicacoes(dados)
          setErro('')
        }
      })
      .catch(() => {
        if (ativo) {
          setErro('Não foi possível carregar as publicações.')
        }
      })

    return () => {
      ativo = false
    }
  }, [])

  return (
    <section className="container pagina">
      <h1>Feed da ConstruFácil</h1>
      <p>Acompanhe novidades e compartilhe informações.</p>

      <Link className="botao" to="/criar-feed">
        Nova publicação
      </Link>

      <h2>Publicações</h2>

      {erro ? (
        <p className="mensagem-erro">{erro}</p>
      ) : publicacoes.length === 0 ? (
        <p>Nenhuma publicação ainda.</p>
      ) : (
        publicacoes.map((item) => (
          <Feed
            key={item.id}
            publicacao={item}
            atualizarLista={carregarPublicacoes}
          />
        ))
      )}
    </section>
  )
}


