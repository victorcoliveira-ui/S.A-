import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { buscarPublicacao, salvarPublicacao } from '../database/db'

export default function EditFeed() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const id = Number(searchParams.get('id'))
  const idValido = Number.isFinite(id) && id > 0

  const [titulo, setTitulo] = useState('')
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState(idValido ? '' : 'Identificador inválido.')
  const [carregando, setCarregando] = useState(idValido)

  useEffect(() => {
    if (!idValido) return

    async function carregar() {
      try {
        const publicacao = await buscarPublicacao(id)

        if (!publicacao) {
          setErro('Publicação não encontrada.')
          return
        }

        setTitulo(publicacao.titulo)
        setTexto(publicacao.texto)
      } catch {
        setErro('Não foi possível carregar a publicação.')
      } finally {
        setCarregando(false)
      }
    }

    carregar()
  }, [id, idValido])

  async function atualizar(e) {
    e.preventDefault()

    if (!titulo.trim() || !texto.trim()) {
      setErro('Preencha todos os campos.')
      return
    }

    try {
      await salvarPublicacao({
        id,
        titulo: titulo.trim(),
        texto: texto.trim(),
        data: new Date().toLocaleDateString('pt-BR')
      })

      navigate('/feed')
    } catch {
      setErro('Não foi possível atualizar a publicação.')
    }
  }

  if (carregando) {
    return <main className="container pagina"><p>Carregando...</p></main>
  }

  return (
    <main className="container pagina">
      <h1>Editar publicação</h1>

      {erro && <p className="mensagem-erro">{erro}</p>}

      {!erro && (
        <form onSubmit={atualizar}>
          <label>
            Título
            <input
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
          </label>

          <label>
            Publicação
            <textarea
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              required
            />
          </label>

          <button className="botao" type="submit">
            Salvar alterações
          </button>
        </form>
      )}
    </main>
  )
}


