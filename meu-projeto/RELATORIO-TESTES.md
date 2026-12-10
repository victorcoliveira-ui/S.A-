# Relatório de Testes - ConstruFácil

**Data:** 09/12/2026

## 1. Testes automatizados

Foi utilizado o Vitest para executar os testes das funções do carrinho.

**Arquivo testado:** `src/carrinho.test.js`

**Resultado:** 10 testes aprovados de 10 executados.

### Funcionalidades verificadas

- Adicionar produto ao carrinho.
- Aumentar a quantidade de um produto.
- Diminuir a quantidade de um produto.
- Remover produto quando a quantidade chega a zero.
- Remover produto do carrinho.
- Calcular a quantidade total de produtos.
- Calcular o valor total do carrinho.
- Impedir a inclusão de produto inválido.
- Validar produto sem nome.
- Validar produto com preço inválido.

## 2. Verificações adicionais

- ESLint: executado sem erros.
- Build de produção: concluído com sucesso.
- PWA: arquivos de service worker e precache gerados.

## 3. Conclusão

Os testes automatizados realizados nas funções do carrinho foram aprovados. As verificações de lint e compilação também foram concluídas sem erros.

Este relatório registra os testes executados e não representa uma validação automatizada de todas as funcionalidades do sistema.
