import { Category } from "../entities/Category";
import { Product } from "../entities/Product";

export const seedCategories = [
  Category.create({
    id: "81fa2ce8-01d7-466e-bfd6-3013cf0e5c51",
    name: "Eletronicos"
  }),
  Category.create({
    id: "5cce9f7e-18ca-4aac-baf9-7937fdc1ebfa",
    name: "Livros"
  })
];

export const seedProducts = [
  Product.create({
    id: "cb154d4d-8387-4d30-96d1-cf1f0893a572",
    name: "Notebook",
    price: 3899.9,
    stock: 8,
    categoryId: "81fa2ce8-01d7-466e-bfd6-3013cf0e5c51"
  }),
  Product.create({
    id: "f31db7fa-afba-4c48-9f00-9e85af197d7e",
    name: "Clean Code",
    price: 119.9,
    stock: 12,
    categoryId: "5cce9f7e-18ca-4aac-baf9-7937fdc1ebfa"
  })
];
