import { Product } from "../../entities/Product";
import { ProductResponseDto } from "./ProductResponseDto";

export class ProductListDto {
  private constructor(
    public readonly page: number,
    public readonly size: number,
    public readonly data: ProductResponseDto[]
  ) {}

  static create(products: Product[], page: number, size: number) {
    return new ProductListDto(
      page,
      size,
      products.map(ProductResponseDto.create)
    );
  }
}
