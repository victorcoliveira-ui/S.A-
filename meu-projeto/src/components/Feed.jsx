import { excluirPublicacao } from '../database/db'

export default function Feed({ publicacao, atualizarLista }) {
  async function excluir() {
    const confirmar = window.confirm('Deseja excluir esta publicação?')

    if (!confirmar) return

    try {
      await excluirPublicacao(publicacao.id)
      atualizarLista()
    } catch {
      alert('Não foi possível excluir a publicação.')
    }
  }

  function editar() {
    window.location.href = `/editar-feed?id=${publicacao.id}`
  }

  return (
    <article className="card-feed">
      <h3>{publicacao.titulo}</h3>
      <p>{publicacao.texto}</p>
      <small>{publicacao.data}</small>

      <div className="acoes-feed">
        <button type="button" onClick={editar}>
          Editar
        </button>

        <button type="button" onClick={excluir}>
          Excluir
        </button>
      </div>
    </article>
  )
}
