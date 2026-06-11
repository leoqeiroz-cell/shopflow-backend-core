export class ProductRequestDto {
  private constructor(
    public readonly name: string,
    public readonly price: number,
    public readonly stock: number,
    public readonly categoryId: string
  ) {}

  static create(data: { name: string; price: number; stock: number; categoryId: string }) {
    return new ProductRequestDto(data.name, data.price, data.stock, data.categoryId);
  }
}
