import { Category } from "../../entities/Category";
import { CategoryResponseDto } from "./CategoryResponseDto";

export class CategoryListDto {
  private constructor(
    public readonly page: number,
    public readonly size: number,
    public readonly data: CategoryResponseDto[]
  ) {}

  static create(categories: Category[], page: number, size: number) {
    return new CategoryListDto(
      page,
      size,
      categories.map(CategoryResponseDto.create)
    );
  }
}
