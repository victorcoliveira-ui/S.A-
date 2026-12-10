import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { salvarPublicacao } from '../database/db'

export default function CreateFeed() {
  const navigate = useNavigate()
  const [titulo, setTitulo] = useState('')
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  async function publicar(e) {
    e.preventDefault()

    if (!titulo.trim() || !texto.trim()) {
      setErro('Preencha todos os campos.')
      return
    }

    try {
      await salvarPublicacao({
        id: Date.now(),
        titulo: titulo.trim(),
        texto: texto.trim(),
        data: new Date().toLocaleDateString('pt-BR')
      })

      navigate('/feed')
    } catch {
      setErro('Não foi possível salvar a publicação.')
    }
  }

  return (
    <main className="container pagina">
      <h1>Nova publicação</h1>

      <form onSubmit={publicar}>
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

        {erro && <p className="mensagem-erro">{erro}</p>}

        <button className="botao" type="submit">
          Publicar
        </button>
      </form>
    </main>
  )
}

