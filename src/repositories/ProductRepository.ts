import { Product } from "../entities/Product";

export class ProductRepository {
  private readonly products = new Map<string, Product>();

  constructor(seed: Product[] = []) {
    seed.forEach((product) => this.products.set(product.id, product));
  }

  async createProduct(product: Product) {
    this.products.set(product.id, product);
    return product;
  }

  async getAllProducts(page: number, size: number) {
    const offset = (page - 1) * size;

    return Array.from(this.products.values()).slice(offset, offset + size);
  }

  async getProductById(id: string) {
    return this.products.get(id) ?? null;
  }

  async updateProduct(product: Product) {
    if (!this.products.has(product.id)) {
      return null;
    }

    this.products.set(product.id, product);
    return product;
  }

  async deleteProduct(id: string) {
    const product = await this.getProductById(id);

    if (!product) {
      return null;
    }

    this.products.delete(id);
    return product;
  }
}
