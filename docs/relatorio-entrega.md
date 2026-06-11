# Relatorio de Entrega - Atividade 09 | CRUD Categorias e Produtos

**Tema:** CRUD de Products e Categories com Repository, Service e Controller  
**Repositorio:** [leoqeiroz-cell/shopflow-backend-core](https://github.com/leoqeiroz-cell/shopflow-backend-core)

## 1. Objetivo

Esta atividade tem como objetivo aplicar uma arquitetura backend organizada em camadas para o gerenciamento de categorias e produtos em uma API de e-commerce. A implementacao foi estruturada com entities, DTOs, repositories, services, controllers, schemas de validacao, middlewares globais e seguranca baseada em JWT.

O principal foco da entrega e demonstrar separacao de responsabilidades: cada camada possui uma funcao especifica e nao invade o papel das demais.

## 2. Arquitetura adotada

A API foi organizada nas seguintes camadas:

| Camada | Responsabilidade |
|---|---|
| Entity | Concentrar regras essenciais do dominio |
| DTO | Padronizar entrada e saida de dados |
| Schema | Validar formato dos dados com Zod |
| Repository | Persistir e recuperar dados |
| Service | Executar regras de negocio |
| Controller | Traduzir HTTP para chamadas de service |
| Routes | Declarar endpoints publicos e protegidos |
| Middlewares | Aplicar logger, autenticacao, autorizacao e tratamento de erros |

Essa divisao torna o codigo mais testavel, manutenivel e alinhado com boas praticas de engenharia de software.

## 3. Ordem de implementacao seguida

Conforme solicitado no enunciado, a implementacao foi organizada na seguinte ordem:

1. Schema do banco em `sql/schema.sql`.
2. Entities `Category` e `Product`.
3. Repositories `CategoryRepository` e `ProductRepository`.
4. Services `CategoryService` e `ProductService`.
5. Controllers `CategoryController` e `ProductController`.
6. Rotas publicas e protegidas.
7. Middlewares de logger, autenticacao, autorizacao e erro.

## 4. Entities

### Category

A entity `Category` e criada exclusivamente pelo metodo estatico `Category.create`. Esse metodo valida a regra minima de negocio do nome da categoria, garantindo que nomes invalidos nao entrem no dominio.

No fluxo de atualizacao foi implementado o metodo `rename`, conforme solicitado. Assim, a alteracao do nome nao e feita diretamente no controller ou service sem passar pela regra da entity.

### Product

A entity `Product` e criada exclusivamente por `Product.create`. Ela valida:

- nome com no minimo 3 caracteres;
- preco positivo;
- estoque maior ou igual a zero;
- associacao com uma categoria informada pelo `categoryId`.

O metodo `update` centraliza as alteracoes permitidas no produto e impede valores invalidos.

## 5. Repositories

### CategoryRepository

Foram implementados os metodos:

- `createCategory`
- `getAllCategories`
- `getCategoryById`
- `updateCategory`
- `deleteCategory`

O metodo `getAllCategories` recebe `page` e `size`, calcula o `offset` e aplica a paginacao. Em uma implementacao com banco relacional, esse comportamento corresponde ao uso de `LIMIT` e `OFFSET`.

### ProductRepository

Foram implementados os metodos:

- `createProduct`
- `getAllProducts`
- `getProductById`
- `updateProduct`
- `deleteProduct`

As buscas de produto retornam tambem o `categoryId`, mantendo a referencia da categoria conforme solicitado.

## 6. Services

### CategoryService

O service implementa:

- `getAll`
- `getById`
- `create`
- `update`
- `delete`

O metodo `create` utiliza `Category.create` antes de persistir. O metodo `update` busca a categoria existente, chama `rename` e somente depois envia a entity atualizada ao repository. O metodo `delete` verifica a existencia antes de remover.

### ProductService

O service implementa:

- `getAll`
- `getById`
- `create`
- `update`
- `delete`

No `create`, o service verifica se a categoria existe antes de construir o produto. No `update`, ele verifica se o produto existe e, caso o `categoryId` seja alterado, tambem valida a existencia da nova categoria.

## 7. Controllers

Os controllers recebem apenas o service como dependencia pelo construtor.

Cada metodo executa apenas:

- validacao de entrada com Zod;
- criacao do DTO quando necessario;
- chamada ao service;
- definicao da resposta HTTP.

Nenhuma regra de negocio foi colocada nos controllers. Isso preserva a arquitetura e deixa as responsabilidades bem delimitadas.

## 8. DTOs

Foram criados DTOs com padrao de classes e metodo estatico `create`:

- `CategoryRequestDto`
- `CategoryResponseDto`
- `CategoryListDto`
- `ProductRequestDto`
- `ProductResponseDto`
- `ProductListDto`

O `ProductResponseDto` inclui exatamente:

- `id`
- `name`
- `price`
- `stock`
- `categoryId`

O `ProductListDto` encapsula:

- `page`
- `size`
- `data`

## 9. Validacao com Zod

Foram criados schemas para:

- parametros de rota (`id` UUID);
- query de paginacao (`page` e `size`);
- criacao e atualizacao de categorias;
- criacao e atualizacao de produtos;
- login.

Os controllers validam os dados antes de chamar os services. Dados invalidos retornam HTTP `400 Bad Request`.

## 10. Rotas publicas e protegidas

As rotas GET sao publicas:

- `GET /categories`
- `GET /categories/:id`
- `GET /products`
- `GET /products/:id`

As rotas de escrita sao protegidas:

- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`
- `POST /products`
- `PUT /products/:id`
- `DELETE /products/:id`

Para acessar rotas protegidas, o usuario precisa enviar um JWT valido. Alem disso, a role deve ser `admin`.

## 11. Autenticacao e autorizacao

Foi implementado um endpoint de apoio:

`POST /auth/login`

Usuarios de teste:

| Perfil | Email | Senha | Role |
|---|---|---|---|
| Administrador | admin@shopflow.com | admin123 | admin |
| Cliente | user@shopflow.com | user123 | customer |

Comportamentos esperados:

- sem token: `401 Unauthorized`;
- token valido com role incorreta: `403 Forbidden`;
- token valido com role admin: permite a operacao.

## 12. Tratamento de erros

O `errorMiddleware` foi aplicado para capturar erros previsiveis da aplicacao:

- erros de validacao do Zod;
- recurso nao encontrado;
- ausencia de token;
- permissao insuficiente;
- erros internos inesperados.

Assim, o servidor nao quebra em cenarios previsiveis e sempre responde com status HTTP adequado.

## 13. Semantica REST

Foram usados status HTTP coerentes:

| Operacao | Status |
|---|---:|
| Listagem | 200 |
| Busca por ID | 200 |
| Criacao | 201 |
| Atualizacao | 200 |
| Delecao | 204 |
| Validacao invalida | 400 |
| Sem token | 401 |
| Role incorreta | 403 |
| Registro inexistente | 404 |

## 14. Conclusao

A API desenvolvida atende aos criterios da atividade ao estruturar o CRUD de categorias e produtos com separacao clara entre camadas. A regra de negocio foi concentrada nos services e entities, enquanto os controllers permaneceram limpos e focados na comunicacao HTTP.

O projeto tambem demonstra boas praticas de seguranca, validacao e tratamento de erros, formando uma base consistente para evolucao futura de um backend de e-commerce.
