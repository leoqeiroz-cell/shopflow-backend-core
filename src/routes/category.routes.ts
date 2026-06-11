import { Router } from "express";
import { CategoryController } from "../controllers/CategoryController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { authorize } from "../middlewares/authorize";

export const createCategoryRoutes = (categoryController: CategoryController) => {
  const router = Router();

  router.get("/", categoryController.getAll);
  router.get("/:id", categoryController.getById);

  router.post("/", authMiddleware, authorize("admin"), categoryController.create);
  router.put("/:id", authMiddleware, authorize("admin"), categoryController.update);
  router.delete("/:id", authMiddleware, authorize("admin"), categoryController.delete);

  return router;
};
