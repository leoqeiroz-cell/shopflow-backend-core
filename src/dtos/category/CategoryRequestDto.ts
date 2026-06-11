export class CategoryRequestDto {
  private constructor(public readonly name: string) {}

  static create(data: { name: string }) {
    return new CategoryRequestDto(data.name);
  }
}
