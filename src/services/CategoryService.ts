import { CategoryListDto } from "../dtos/category/CategoryListDto";
import { CategoryRequestDto } from "../dtos/category/CategoryRequestDto";
import { CategoryResponseDto } from "../dtos/category/CategoryResponseDto";
import { Category } from "../entities/Category";
import { NotFoundError } from "../errors/AppError";
import { CategoryRepository } from "../repositories/CategoryRepository";

export class CategoryService {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async getAll(page: number, size: number) {
    const categories = await this.categoryRepository.getAllCategories(page, size);
    return CategoryListDto.create(categories, page, size);
  }

  async getById(id: string) {
    const category = await this.categoryRepository.getCategoryById(id);

    if (!category) {
      throw new NotFoundError("Category not found");
    }

    return CategoryResponseDto.create(category);
  }

  async create(dto: CategoryRequestDto) {
    const category = Category.create({ name: dto.name });
    const createdCategory = await this.categoryRepository.createCategory(category);

    return CategoryResponseDto.create(createdCategory);
  }

  async update(id: string, dto: CategoryRequestDto) {
    const category = await this.categoryRepository.getCategoryById(id);

    if (!category) {
      throw new NotFoundError("Category not found");
    }

    category.rename(dto.name);

    const updatedCategory = await this.categoryRepository.updateCategory(category);

    if (!updatedCategory) {
      throw new NotFoundError("Category not found");
    }

    return CategoryResponseDto.create(updatedCategory);
  }

  async delete(id: string) {
    const category = await this.categoryRepository.getCategoryById(id);

    if (!category) {
      throw new NotFoundError("Category not found");
    }

    await this.categoryRepository.deleteCategory(id);
  }
}
