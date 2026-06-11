import express from "express";
import "express-async-errors";
import { AuthController } from "./controllers/AuthController";
import { CategoryController } from "./controllers/CategoryController";
import { ProductController } from "./controllers/ProductController";
import { seedCategories, seedProducts } from "./database/seed";
import { errorMiddleware } from "./middlewares/errorMiddleware";
import { loggerMiddleware } from "./middlewares/loggerMiddleware";
import { CategoryRepository } from "./repositories/CategoryRepository";
import { ProductRepository } from "./repositories/ProductRepository";
import { createAuthRoutes } from "./routes/auth.routes";
import { createCategoryRoutes } from "./routes/category.routes";
import { createProductRoutes } from "./routes/product.routes";
import { CategoryService } from "./services/CategoryService";
import { ProductService } from "./services/ProductService";

const categoryRepository = new CategoryRepository(seedCategories);
const productRepository = new ProductRepository(seedProducts);

const categoryService = new CategoryService(categoryRepository);
const productService = new ProductService(productRepository, categoryRepository);

const categoryController = new CategoryController(categoryService);
const productController = new ProductController(productService);
const authController = new AuthController();

export const app = express();

app.use(express.json());
app.use(loggerMiddleware);

app.get("/", (_req, res) => {
  return res.status(200).json({
    message: "ShopFlow Backend Core",
    resources: ["/auth/login", "/categories", "/products"]
  });
});

app.use("/auth", createAuthRoutes(authController));
app.use("/categories", createCategoryRoutes(categoryController));
app.use("/products", createProductRoutes(productController));

app.use(errorMiddleware);
