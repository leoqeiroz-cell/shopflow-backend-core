import { Category } from "../../entities/Category";

export class CategoryResponseDto {
  private constructor(
    public readonly id: string,
    public readonly name: string
  ) {}

  static create(category: Category) {
    return new CategoryResponseDto(category.id, category.name);
  }
}
