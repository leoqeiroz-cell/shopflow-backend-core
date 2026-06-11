import { ProductListDto } from "../dtos/product/ProductListDto";
import { ProductRequestDto } from "../dtos/product/ProductRequestDto";
import { ProductResponseDto } from "../dtos/product/ProductResponseDto";
import { Product } from "../entities/Product";
import { NotFoundError } from "../errors/AppError";
import { CategoryRepository } from "../repositories/CategoryRepository";
import { ProductRepository } from "../repositories/ProductRepository";

export class ProductService {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly categoryRepository: CategoryRepository
  ) {}

  async getAll(page: number, size: number) {
    const products = await this.productRepository.getAllProducts(page, size);
    return ProductListDto.create(products, page, size);
  }

  async getById(id: string) {
    const product = await this.productRepository.getProductById(id);

    if (!product) {
      throw new NotFoundError("Product not found");
    }

    return ProductResponseDto.create(product);
  }

  async create(dto: ProductRequestDto) {
    const category = await this.categoryRepository.getCategoryById(dto.categoryId);

    if (!category) {
      throw new NotFoundError("Category not found");
    }

    const product = Product.create({
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
      categoryId: dto.categoryId
    });

    const createdProduct = await this.productRepository.createProduct(product);

    return ProductResponseDto.create(createdProduct);
  }

  async update(id: string, dto: Partial<ProductRequestDto>) {
    const product = await this.productRepository.getProductById(id);

    if (!product) {
      throw new NotFoundError("Product not found");
    }

    if (dto.categoryId && dto.categoryId !== product.categoryId) {
      const category = await this.categoryRepository.getCategoryById(dto.categoryId);

      if (!category) {
        throw new NotFoundError("Category not found");
      }
    }

    product.update(dto);

    const updatedProduct = await this.productRepository.updateProduct(product);

    if (!updatedProduct) {
      throw new NotFoundError("Product not found");
    }

    return ProductResponseDto.create(updatedProduct);
  }

  async delete(id: string) {
    const product = await this.productRepository.getProductById(id);

    if (!product) {
      throw new NotFoundError("Product not found");
    }

    await this.productRepository.deleteProduct(id);
  }
}
