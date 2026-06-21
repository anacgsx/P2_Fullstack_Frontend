# P2 Fullstack — API + Frontend React

Projeto fullstack acadêmico desenvolvido para a atividade de **Frontend e Integração com Backend**. A entrega contém uma API Node.js/Express já existente e um frontend novo em **React + Tailwind CSS**, integrado às rotas protegidas por JWT e preparado para execução completa com **Docker** e **Docker Compose**.

---

## 1. Objetivo da aplicação

A aplicação permite que o usuário acesse uma interface web moderna, responsiva e organizada para interagir com todos os recursos do backend:

- autenticação com login e cadastro;
- armazenamento e uso do token JWT;
- proteção de páginas para usuários autenticados;
- controle de acesso para área administrativa;
- CRUD de usuários em banco relacional PostgreSQL;
- CRUD de carros, motos e marcas de roupa em banco NoSQL MongoDB;
- mensagens visuais de sucesso e erro;
- execução integrada entre frontend, backend e bancos via Docker Compose.

---

## 2. Tecnologias utilizadas

### Backend

- Node.js 20
- Express
- PostgreSQL
- MongoDB
- JWT
- bcryptjs
- Joi
- Helmet
- CORS
- express-rate-limit
- Morgan
- Swagger
- Jest
- Supertest
- Docker
- Docker Compose

### Frontend

- React
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- Nginx para servir o build em produção
- Docker
- Docker Compose

---

## 3. Funcionalidades implementadas no frontend

### Autenticação

- Tela de login integrada à rota `POST /api/auth/login`.
- Tela de cadastro integrada à rota `POST /api/auth/register`.
- Armazenamento do token JWT no `localStorage`.
- Armazenamento dos dados do usuário autenticado no `localStorage`.
- Envio automático do token em requisições protegidas usando o header:

```http
Authorization: Bearer <token>
```

### Controle de acesso

- Usuários sem login são redirecionados para `/login`.
- Usuários autenticados conseguem acessar o painel e os CRUDs NoSQL.
- A tela de usuários fica disponível somente para usuários com perfil `admin`.
- Usuários sem permissão são redirecionados para uma tela de acesso negado.

### CRUDs disponíveis

#### Usuários

Integração com as rotas:

- `GET /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `POST /api/auth/register` para cadastrar novos usuários

Observação: o backend cria novos cadastros com perfil `user`. Por isso, quando o administrador cadastra um usuário como `admin`, o frontend primeiro cria o usuário pela rota de registro e depois atualiza o perfil pela rota administrativa de usuários.

#### Carros

Integração com:

- `GET /api/cars`
- `POST /api/cars`
- `PUT /api/cars/:id`
- `DELETE /api/cars/:id`

Campos utilizados:

- modelo
- marca
- ano
- cor
- preço

#### Motos

Integração com:

- `GET /api/motorcycles`
- `POST /api/motorcycles`
- `PUT /api/motorcycles/:id`
- `DELETE /api/motorcycles/:id`

Campos utilizados:

- modelo
- marca
- cilindradas
- ano
- preço

#### Marcas de roupa

Integração com:

- `GET /api/clothing-brands`
- `POST /api/clothing-brands`
- `PUT /api/clothing-brands/:id`
- `DELETE /api/clothing-brands/:id`

Campos utilizados:

- nome
- segmento
- país de origem
- ano de fundação
- status ativo/inativo

---

## 4. Evidência dos requisitos obrigatórios

| Requisito | Como foi atendido |
|---|---|
| Frontend em React | Criado na pasta `frontend/` usando React e Vite. |
| Tailwind CSS | Toda a interface foi estilizada com classes Tailwind. |
| Consumo do backend anterior | O frontend consome as rotas reais da API em `/api`. |
| Integração completa | Login, cadastro, token JWT, CRUDs NoSQL e CRUD de usuários foram integrados. |
| Docker no frontend | Criado `frontend/Dockerfile` com build React e Nginx. |
| Docker Compose | O `docker-compose.yml` sobe API, frontend, PostgreSQL e MongoDB. |
| Sem npm manual como fluxo principal | A execução documentada usa `docker compose up --build`. |
| Tela de login | Implementada em `frontend/src/pages/LoginPage.jsx`. |
| Token JWT | Armazenado no `localStorage` e enviado por interceptor Axios. |
| Rotas protegidas | Implementadas em `frontend/src/routes/ProtectedRoute.jsx`. |
| Navegação entre telas | Implementada com React Router DOM e Navbar responsiva. |
| CRUD de usuários | Implementado em `frontend/src/pages/UsersPage.jsx`. |
| CRUD de itens | Implementado em `frontend/src/pages/ResourcePage.jsx`. |
| Mensagens de sucesso e erro | Implementadas com `ToastContext`. |
| Responsividade | Layout adaptado para desktop e mobile com Tailwind. |
| Variáveis de ambiente | `VITE_API_URL` configurada em `.env.example` e Docker Compose. |
| Comunicação entre containers | Todos os serviços estão na rede `p2_network`. |

---

## 5. Estrutura do projeto

```text
P2_Fullstack_API/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── docs/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── tests/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── .env.example
├── Dockerfile
├── Dockerfile.test
├── docker-compose.yml
├── .env.example
├── package.json
└── README.md
```

---

## 6. Variáveis de ambiente

O arquivo `.env.example` contém as configurações necessárias para executar o projeto.

```env
NODE_ENV=development
PORT=3000
API_BASE_URL=http://localhost:3000/api
JWT_SECRET=troque-essa-chave-em-producao
JWT_EXPIRES_IN=1d

POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_DB=p2_fullstack
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

MONGO_URI=mongodb://mongo:27017/p2_fullstack

ADMIN_NAME=Administrador
ADMIN_EMAIL=admin@admin.com
ADMIN_PASSWORD=Admin12345

VITE_API_URL=http://localhost:3000/api
```

### Variável usada pelo frontend

| Variável | Função | Valor padrão |
|---|---|---|
| `VITE_API_URL` | Define a URL base usada pelo Axios para consumir a API | `http://localhost:3000/api` |

No Docker Compose, essa variável é enviada como argumento de build para o frontend.

---

## 7. Como executar o projeto completo com Docker

### Pré-requisitos

- Docker instalado.
- Docker Compose instalado.

### Passo 1 — Entrar na pasta do projeto

```bash
cd P2_Fullstack_Frontend
```

### Passo 2 — Criar o arquivo `.env`

```bash
cp .env.example .env
```

No Windows PowerShell, use:

```powershell
copy .env.example .env
```

### Passo 3 — Subir todos os containers

```bash
docker compose up --build
```

Esse comando sobe:

- `p2_fullstack_api` — backend Node.js/Express;
- `p2_fullstack_frontend` — frontend React servido pelo Nginx;
- `p2_fullstack_postgres` — banco relacional PostgreSQL;
- `p2_fullstack_mongo` — banco NoSQL MongoDB.

---

## 8. Portas da aplicação

| Serviço | Porta no host | URL |
|---|---:|---|
| Frontend | `5173` | `http://localhost:5173` |
| API | `3000` | `http://localhost:3000` |
| Health check da API | `3000` | `http://localhost:3000/api/health` |
| Swagger da API | `3000` | `http://localhost:3000/api-docs` |
| PostgreSQL | `5432` | uso interno/externo pelo banco |
| MongoDB | `27017` | uso interno/externo pelo banco |

---

## 9. Primeiro acesso

Após subir os containers, acesse:

```text
http://localhost:5173
```

Use o administrador padrão criado automaticamente pelo backend:

```text
E-mail: admin@admin.com
Senha: Admin12345
```

Com esse usuário é possível acessar:

- painel principal;
- CRUD de carros;
- CRUD de motos;
- CRUD de marcas de roupa;
- CRUD de usuários.

Usuários cadastrados pela tela pública de cadastro entram com perfil `user`, então conseguem acessar os CRUDs NoSQL, mas não conseguem acessar a área administrativa de usuários.

---

## 10. Como executar os testes da API

O projeto mantém os testes de integração do backend com Jest e Supertest.

Para executar os testes via Docker Compose:

```bash
docker compose --profile test up --build tests
```

Os testes validam:

- health check;
- autenticação;
- cadastro e login;
- autorização de usuário administrador;
- bloqueio de usuário comum em rotas administrativas;
- CRUD de usuários;
- CRUD de carros;
- CRUD de motos;
- CRUD de marcas de roupa.

---

## 11. Como a integração frontend + backend funciona

A comunicação com a API foi centralizada em:

```text
frontend/src/services/api.js
```

Esse arquivo cria uma instância Axios com a URL base definida em `VITE_API_URL`.

Antes de cada requisição, o interceptor busca o token salvo no navegador e adiciona automaticamente:

```js
config.headers.Authorization = `Bearer ${token}`;
```

Com isso, as telas de CRUD conseguem consumir rotas protegidas sem repetir lógica de autenticação em cada componente.

---

## 12. Organização do frontend

### `components/`

Componentes reutilizáveis da interface:

- `Button`
- `Input`
- `Select`
- `Checkbox`
- `Card`
- `Badge`
- `Navbar`
- `Layout`
- `Loading`
- `EmptyState`
- `ConfirmModal`

### `context/`

Gerenciamento de estado global:

- `AuthContext`: controla login, cadastro, logout, token, usuário e perfil.
- `ToastContext`: controla mensagens de sucesso, erro e informação.

### `pages/`

Telas principais:

- `LoginPage`
- `RegisterPage`
- `DashboardPage`
- `ResourcePage`
- `UsersPage`
- `AccessDeniedPage`
- `NotFoundPage`

### `routes/`

- `ProtectedRoute`: protege páginas que exigem autenticação e perfil admin.

### `services/`

- `api.js`: configuração base do Axios.
- `authService.js`: chamadas de login e cadastro.
- `crudService.js`: serviço genérico para CRUDs NoSQL.

### `utils/`

- formatação de moeda;
- formatação de datas;
- tratamento de mensagens de erro da API.

---

## 13. Dockerfile do frontend

O frontend possui um Dockerfile próprio em:

```text
frontend/Dockerfile
```

Ele funciona em duas etapas:

1. Usa Node.js para instalar dependências e gerar o build de produção com Vite.
2. Usa Nginx Alpine para servir os arquivos estáticos gerados em `dist/`.

Resumo:

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
ARG VITE_API_URL=http://localhost:3000/api
ENV VITE_API_URL=$VITE_API_URL
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 14. Docker Compose

O `docker-compose.yml` contempla a aplicação completa:

```yaml
services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      args:
        VITE_API_URL: ${VITE_API_URL:-http://localhost:3000/api}
    ports:
      - "5173:80"

  postgres:
    image: postgres:16-alpine

  mongo:
    image: mongo:7
```

Todos os containers usam a rede `p2_network`, permitindo comunicação interna entre API e bancos.

---

## 15. Tratamento de erros no frontend

O frontend trata erros retornados pela API, incluindo:

- credenciais inválidas;
- token ausente;
- token inválido ou expirado;
- acesso negado;
- validações do Joi;
- recursos inexistentes;
- falha de conexão com o backend.

As mensagens aparecem em notificações visuais no canto superior da tela.

---

## 16. Responsividade

A interface usa Tailwind CSS com classes responsivas para se adaptar a:

- celulares;
- tablets;
- notebooks;
- desktops.

Exemplos aplicados:

- navbar com menu mobile;
- tabelas com rolagem horizontal;
- formulários em uma coluna no mobile e múltiplas colunas no desktop;
- cards adaptáveis por grid responsivo.

---

## 17. Observações importantes

- O frontend foi feito para consumir a API usando a base `http://localhost:3000/api`.
- Caso altere a porta da API, atualize `VITE_API_URL` no `.env`.
- Se o token expirar, o frontend limpa a sessão e exige novo login.
- O CRUD de usuários depende do perfil `admin` porque o backend protege `/api/users` com autorização administrativa.
- O projeto está preparado para ser executado como entrega completa via Docker Compose.
