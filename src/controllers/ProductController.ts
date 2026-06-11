import { Request, Response } from "express";
import { ProductRequestDto } from "../dtos/product/ProductRequestDto";
import { paginationQuerySchema, paramsSchema } from "../schemas/common.schema";
import { createProductSchema, updateProductSchema } from "../schemas/product.schema";
import { ProductService } from "../services/ProductService";

export class ProductController {
  constructor(private readonly productService: ProductService) {}

  getAll = async (req: Request, res: Response) => {
    const { page, size } = paginationQuerySchema.parse(req.query);
    const products = await this.productService.getAll(page, size);

    return res.status(200).json(products);
  };

  getById = async (req: Request, res: Response) => {
    const { id } = paramsSchema.parse(req.params);
    const product = await this.productService.getById(id);

    return res.status(200).json(product);
  };

  create = async (req: Request, res: Response) => {
    const data = createProductSchema.parse(req.body);
    const dto = ProductRequestDto.create(data);
    const product = await this.productService.create(dto);

    return res.status(201).json(product);
  };

  update = async (req: Request, res: Response) => {
    const { id } = paramsSchema.parse(req.params);
    const data = updateProductSchema.parse(req.body);
    const product = await this.productService.update(id, data);

    return res.status(200).json(product);
  };

  delete = async (req: Request, res: Response) => {
    const { id } = paramsSchema.parse(req.params);
    await this.productService.delete(id);

    return res.status(204).send();
  };
}
