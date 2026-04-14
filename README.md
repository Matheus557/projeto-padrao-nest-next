# Full Stack Template (NestJS + Next.js + PostgreSQL + Prisma + JWT)

## Requisitos
- Docker
- Docker Compose
- Node.js 20+

## Estrutura do projeto

```
backend/          # NestJS API
  src/
  prisma/
  Dockerfile
  .env.example
  package.json

front/            # Next.js Frontend
  app/
  context/
  services/
  components/
  .env.example

docker-compose.yml
```

## Setup completo

### 1. Backend (API)
```bash
# Iniciar containers
docker-compose up --build -d

# Verificar status
docker-compose ps
```

### 2. Frontend (Next.js)
```bash
cd front

# Instalar dependências
npm install

# Configurar ambiente
cp .env.example .env.local

# Iniciar desenvolvimento
npm run dev
```

## Endpoints da API

### Autenticação
- `POST /auth/register` - Registrar usuário
- `POST /auth/login` - Login (retorna cookie HttpOnly)
- `POST /auth/logout` - Logout
- `GET /auth/validate` - Validar token

### Usuários (Protegido)
- `GET /users` - Listar usuários
- `GET /users/:id` - Buscar usuário
- `POST /users` - Criar usuário
- `PATCH /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Remover usuário

## Páginas do Frontend

- `/` - Redireciona automaticamente
- `/login` - Página de login
- `/register` - Página de registro
- `/dashboard` - Painel protegido

## Segurança

- JWT em cookie HttpOnly
- Proteção de rotas server-side
- Context API para estado global
- Axios com interceptores
- Tema dark personalizado
GET /users/:id
POST /users
PATCH /users/:id
DELETE /users/:id

## Segurança
- JWT em HttpOnly Cookie `Authentication`
- Helmet
- CORS habilitado
- Rate limit em `/auth/login`
- ValidationPipe global
- Guard global de autenticação, usando decorator `@Public()` para rotas abertas
- Interceptor de log global
- Filtro global de exceções sem stacktrace em produção

## Variáveis de ambiente (backend/.env)
- DATABASE_URL
- JWT_SECRET
- JWT_EXPIRES_IN
- PORT
- NODE_ENV
- RATE_LIMIT_TTL
- RATE_LIMIT_LIMIT
