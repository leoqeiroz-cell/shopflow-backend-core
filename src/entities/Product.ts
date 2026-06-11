import { randomUUID } from "crypto";
import { BadRequestError } from "../errors/AppError";

type ProductProps = {
  id?: string;
  name: string;
  price: number;
  stock: number;
  categoryId: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export class Product {
  private constructor(
    public readonly id: string,
    public name: string,
    public price: number,
    public stock: number,
    public categoryId: string,
    public readonly createdAt: Date,
    public updatedAt: Date
  ) {}

  static create(props: ProductProps) {
    const name = props.name.trim();

    if (name.length < 3) {
      throw new BadRequestError("Product name must contain at least 3 characters");
    }

    if (props.price <= 0) {
      throw new BadRequestError("Product price must be positive");
    }

    if (props.stock < 0) {
      throw new BadRequestError("Product stock must be greater than or equal to zero");
    }

    const now = new Date();

    return new Product(
      props.id ?? randomUUID(),
      name,
      props.price,
      props.stock,
      props.categoryId,
      props.createdAt ?? now,
      props.updatedAt ?? now
    );
  }

  update(data: Partial<Pick<Product, "name" | "price" | "stock" | "categoryId">>) {
    if (data.name !== undefined) {
      const normalizedName = data.name.trim();

      if (normalizedName.length < 3) {
        throw new BadRequestError("Product name must contain at least 3 characters");
      }

      this.name = normalizedName;
    }

    if (data.price !== undefined) {
      if (data.price <= 0) {
        throw new BadRequestError("Product price must be positive");
      }

      this.price = data.price;
    }

    if (data.stock !== undefined) {
      if (data.stock < 0) {
        throw new BadRequestError("Product stock must be greater than or equal to zero");
      }

      this.stock = data.stock;
    }

    if (data.categoryId !== undefined) {
      this.categoryId = data.categoryId;
    }

    this.updatedAt = new Date();
  }
}
