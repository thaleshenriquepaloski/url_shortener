# URL Shortener API

API encurtadora de URL simples e performático, construído com *Node.js* e *TypeScript*

## Tecnologias:

- **Node.js** (ambiente de execução)
- **TypeScript** (tipagem estática)
- **Express** (framework web)
- **Prisma ORM** (manipulação de banco de dados)
- **SQLITE** (banco de dados local)

## Funcionalidades:

- [x] Geração de códigos aleatórios de 6 caracteres.
- [x] Persistência de URLs originais no banco de dados.
- [x] Redirecionamento automático via ShortCode.
- [x] Listagem de todos os links encurtados.
- [x] Sistema de Retry (5 tentativas) em caso de colisão de código.


## Como executar:

1. **Clone do repositório**:
    ```
   git clone git@github.com:thaleshenriquepaloski/url_shortener.git
   cd url_shortener

2. **Instale as dependências:**:
    ```
   npm install

3. **Configure o Banco de Dados**:
    ```
   npx prisma migrate dev --name init
   npx prisma generate

4. **Inicie o servidor**:
    ```
   npm run dev


## Endpoints

- `POST`: **/shorten** (recebe a { "originalUrl": "www.exemplo.com.br" }) e retorna o shortCode.
- `GET`: **/:code**    (Redireciona para a URL original)
- `GET`: **/**         (Retorna a lista de todos os links no banco)