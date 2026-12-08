const NOME_BANCO = 'construfacil'
const NOME_TABELA = 'publicacoes'

function abrirBanco() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(NOME_BANCO, 1)

    request.onupgradeneeded = () => {
      const banco = request.result

      if (!banco.objectStoreNames.contains(NOME_TABELA)) {
        banco.createObjectStore(NOME_TABELA, { keyPath: 'id' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function listarPublicacoes() {
  const banco = await abrirBanco()

  return new Promise((resolve, reject) => {
    const transacao = banco.transaction(NOME_TABELA, 'readonly')
    const request = transacao.objectStore(NOME_TABELA).getAll()

    request.onsuccess = () => {
      const publicacoes = request.result.sort((a, b) => b.id - a.id)
      resolve(publicacoes)
    }

    request.onerror = () => reject(request.error)

    transacao.oncomplete = () => banco.close()
    transacao.onerror = () => {
      banco.close()
      reject(transacao.error)
    }
  })
}

export async function buscarPublicacao(id) {
  const banco = await abrirBanco()

  return new Promise((resolve, reject) => {
    const transacao = banco.transaction(NOME_TABELA, 'readonly')
    const request = transacao.objectStore(NOME_TABELA).get(id)

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)

    transacao.oncomplete = () => banco.close()
    transacao.onerror = () => {
      banco.close()
      reject(transacao.error)
    }
  })
}

export async function salvarPublicacao(publicacao) {
  const banco = await abrirBanco()

  return new Promise((resolve, reject) => {
    const transacao = banco.transaction(NOME_TABELA, 'readwrite')

    transacao.objectStore(NOME_TABELA).put(publicacao)

    transacao.oncomplete = () => {
      banco.close()
      resolve()
    }

    transacao.onerror = () => {
      banco.close()
      reject(transacao.error)
    }
  })
}

export async function excluirPublicacao(id) {
  const banco = await abrirBanco()

  return new Promise((resolve, reject) => {
    const transacao = banco.transaction(NOME_TABELA, 'readwrite')

    transacao.objectStore(NOME_TABELA).delete(id)

    transacao.oncomplete = () => {
      banco.close()
      resolve()
    }

    transacao.onerror = () => {
      banco.close()
      reject(transacao.error)
    }
  })
}
