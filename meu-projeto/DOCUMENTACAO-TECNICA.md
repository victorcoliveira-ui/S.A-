# DOCUMENTAÇÃO TÉCNICA — CONSTRU FÁCIL

## 1. Apresentação

A ConstruFácil é uma loja virtual de materiais de construção desenvolvida como projeto acadêmico. O sistema permite visualizar produtos, pesquisar por nome ou categoria, adicionar itens ao carrinho e realizar operações de gerenciamento de publicações.

O projeto foi desenvolvido utilizando React, JavaScript e Vite.

## 2. Tecnologias utilizadas

- React: construção da interface e dos componentes.
- JavaScript: implementação das funcionalidades.
- Vite: ambiente de desenvolvimento e geração da versão de produção.
- React Router DOM: gerenciamento das rotas e navegação.
- CSS: estilização e adaptação da interface.
- IndexedDB: armazenamento local das publicações.
- LocalStorage: armazenamento local de produtos, carrinho, cadastro e estado de acesso.
- Vitest: execução dos testes automatizados.
- ESLint: verificação da qualidade do código.
- PWA: recursos de instalação e funcionamento offline.

## 3. Organização do projeto

- `src/components`: componentes reutilizáveis, como cabeçalho, carrinho, feed e rodapé.
- `src/pages`: páginas da aplicação.
- `src/database/db.js`: operações de armazenamento das publicações no IndexedDB.
- `src/produtos.js`: lista inicial de produtos.
- `src/carrinho.js`: funções de gerenciamento e cálculo do carrinho.
- `src/carrinho.test.js`: testes automatizados das funções do carrinho.
- `src/App.jsx`: componente principal e configuração das rotas.
- `src/App.css` e `src/index.css`: estilos da aplicação.
- `public`: imagens, ícones e arquivos públicos.

## 4. Rotas da aplicação

A navegação é realizada utilizando React Router DOM.

| Rota | Funcionalidade |
|---|---|
| `/` | Página inicial e catálogo de produtos |
| `/feed` | Listagem de publicações |
| `/criar-feed` | Criação de publicação |
| `/editar-feed` | Edição de publicação pelo identificador |
| `/carrinho` | Visualização e gerenciamento do carrinho |
| `/login` | Acesso à área administrativa |
| `/cadastro` | Cadastro de usuário |
| `/admin` | Gerenciamento de produtos |

## 5. Funcionalidades principais

### 5.1 Catálogo de produtos

O catálogo apresenta os materiais de construção disponíveis, com nome, descrição, categoria, preço e imagem. Também possui pesquisa e filtros por categoria.

### 5.2 Carrinho de compras

O carrinho permite:
- Adicionar produtos.
- Aumentar e diminuir quantidades.
- Remover produtos.
- Calcular a quantidade total de itens.
- Calcular o valor total da compra.

As funções de gerenciamento estão organizadas no arquivo `src/carrinho.js`.

### 5.3 Gerenciamento de produtos

A área administrativa permite cadastrar, editar e excluir produtos. As alterações são armazenadas no LocalStorage do navegador.

### 5.4 Feed de publicações

O Feed permite criar, listar, editar e excluir publicações.

Cada publicação possui:
- `id`: identificador da publicação.
- `titulo`: título da publicação.
- `texto`: conteúdo.
- `data`: data de criação ou atualização.

As operações são realizadas pelo arquivo `src/database/db.js`.

## 6. Armazenamento de dados

O projeto utiliza dois recursos de armazenamento do próprio navegador.

### LocalStorage

Utilizado para armazenar:
- Produtos e alterações realizadas na área administrativa.
- Itens e quantidades do carrinho.
- Cadastros realizados na página de cadastro.
- Estado de acesso à área administrativa.

### IndexedDB

Utilizado para armazenar as publicações do Feed.

O banco local possui o nome `construfacil` e utiliza a estrutura `publicacoes`, com o campo `id` como identificador de cada registro.

As operações implementadas são:
- Listar publicações.
- Buscar publicação pelo identificador.
- Salvar ou atualizar publicação.
- Excluir publicação.

**Observação:** o armazenamento é realizado localmente no navegador. O projeto não possui integração com banco de dados relacional ou servidor externo nesta etapa.

## 7. Testes e validações

O projeto utiliza Vitest para testar as funções do carrinho.

Foram realizados 10 testes automatizados, verificando:
- Adição de produtos.
- Aumento e diminuição de quantidades.
- Remoção de produtos.
- Cálculo da quantidade total.
- Cálculo do valor total.
- Validação de produtos inválidos.

Todos os 10 testes foram aprovados.

Também foram realizadas verificações com ESLint, compilação de produção e testes manuais de navegação e funcionalidades.

## 8. Implantação

O código-fonte está armazenado no GitHub, utilizando o Git para controle de versão.

A aplicação está hospedada no Vercel, com integração ao repositório.

O projeto também possui configuração PWA para permitir instalação e recursos de funcionamento offline.

## 9. Limitações atuais

- O armazenamento de dados é local e não compartilhado entre diferentes dispositivos.
- Não existe integração com banco de dados relacional em servidor.
- O acesso administrativo é demonstrativo, com credenciais definidas no código.
- O cadastro de usuários utiliza armazenamento local e não possui autenticação segura para produção.

## 10. Considerações finais

A ConstruFácil foi desenvolvida com o objetivo de aplicar conhecimentos de desenvolvimento web, organização de componentes, navegação entre páginas, manipulação de dados, testes automatizados e controle de versão.

O projeto possui funcionalidades de loja virtual e gerenciamento de publicações, com armazenamento local e implantação na plataforma Vercel.
