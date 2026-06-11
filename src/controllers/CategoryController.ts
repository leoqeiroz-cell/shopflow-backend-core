import { Request, Response } from "express";
import { CategoryRequestDto } from "../dtos/category/CategoryRequestDto";
import { CategoryService } from "../services/CategoryService";
import { createCategorySchema, updateCategorySchema } from "../schemas/category.schema";
import { paginationQuerySchema, paramsSchema } from "../schemas/common.schema";

export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  getAll = async (req: Request, res: Response) => {
    const { page, size } = paginationQuerySchema.parse(req.query);
    const categories = await this.categoryService.getAll(page, size);

    return res.status(200).json(categories);
  };

  getById = async (req: Request, res: Response) => {
    const { id } = paramsSchema.parse(req.params);
    const category = await this.categoryService.getById(id);

    return res.status(200).json(category);
  };

  create = async (req: Request, res: Response) => {
    const data = createCategorySchema.parse(req.body);
    const dto = CategoryRequestDto.create(data);
    const category = await this.categoryService.create(dto);

    return res.status(201).json(category);
  };

  update = async (req: Request, res: Response) => {
    const { id } = paramsSchema.parse(req.params);
    const data = updateCategorySchema.parse(req.body);
    const dto = CategoryRequestDto.create(data);
    const category = await this.categoryService.update(id, dto);

    return res.status(200).json(category);
  };

  delete = async (req: Request, res: Response) => {
    const { id } = paramsSchema.parse(req.params);
    await this.categoryService.delete(id);

    return res.status(204).send();
  };
}
