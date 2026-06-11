import { Router } from "express";
import { ProductController } from "../controllers/ProductController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/authorize";

export const createProductRoutes = (productController: ProductController) => {
  const router = Router();

  router.get("/", productController.getAll);
  router.get("/:id", productController.getById);

  router.post("/", authMiddleware, authorize("admin"), productController.create);
  router.put("/:id", authMiddleware, authorize("admin"), productController.update);
  router.delete("/:id", authMiddleware, authorize("admin"), productController.delete);

  return router;
};
