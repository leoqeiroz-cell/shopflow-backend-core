# ShopFlow Backend Core

ShopFlow backend core API implementing Products and Categories CRUD with Repository, Service and Controller architecture, Zod validation, JWT authentication, role-based authorization and academic delivery report.

Projeto academico da **Atividade 09 | CRUD Categorias e Produtos**, desenvolvido com separacao de responsabilidades em camadas, entities ricas, DTOs, middlewares, autenticacao JWT e autorizacao por role.

## Tecnologias

- Node.js
- Express.js
- TypeScript
- Zod
- JWT
- Repository Pattern
- Service Layer

## Como executar

```bash
npm install
npm run dev
```

Para gerar a build:

```bash
npm run build
npm start
```

## Autenticacao para testes

Endpoint:

```http
POST /auth/login
```

Admin:

```json
{
  "email": "admin@shopflow.com",
  "password": "admin123"
}
```

Cliente comum:

```json
{
  "email": "user@shopflow.com",
  "password": "user123"
}
```

Use o token retornado no header:

```http
Authorization: Bearer seu_token
```

## Rotas publicas

- `GET /categories?page=1&size=10`
- `GET /categories/:id`
- `GET /products?page=1&size=10`
- `GET /products/:id`

## Rotas protegidas

As rotas abaixo exigem JWT valido e role `admin`:

- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

## Entrega

- [Relatorio academico](docs/relatorio-entrega.md)
- [Schema SQL](sql/schema.sql)

## Repositorio

[leoqeiroz-cell/shopflow-backend-core](https://github.com/leoqeiroz-cell/shopflow-backend-core)
