-- ShopFlow Backend Core
-- Schema relacional de referencia para Categories e Products

CREATE TABLE categories (
  id UUID PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id UUID PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  price DECIMAL(10, 2) NOT NULL CHECK (price > 0),
  stock INTEGER NOT NULL CHECK (stock >= 0),
  category_id UUID NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE INDEX idx_products_category_id ON products(category_id);

-- Consulta de categorias com paginacao
-- SELECT id, name, created_at, updated_at
-- FROM categories
-- ORDER BY created_at DESC
-- LIMIT $1 OFFSET $2;

-- Consulta de produtos com paginacao
-- SELECT id, name, price, stock, category_id, created_at, updated_at
-- FROM products
-- ORDER BY created_at DESC
-- LIMIT $1 OFFSET $2;
