import { Category } from "../entities/Category";

export class CategoryRepository {
  private readonly categories = new Map<string, Category>();

  constructor(seed: Category[] = []) {
    seed.forEach((category) => this.categories.set(category.id, category));
  }

  async createCategory(category: Category) {
    this.categories.set(category.id, category);
    return category;
  }

  async getAllCategories(page: number, size: number) {
    const offset = (page - 1) * size;

    return Array.from(this.categories.values()).slice(offset, offset + size);
  }

  async getCategoryById(id: string) {
    return this.categories.get(id) ?? null;
  }

  async updateCategory(category: Category) {
    if (!this.categories.has(category.id)) {
      return null;
    }

    this.categories.set(category.id, category);
    return category;
  }

  async deleteCategory(id: string) {
    const category = await this.getCategoryById(id);

    if (!category) {
      return null;
    }

    this.categories.delete(id);
    return category;
  }
}
