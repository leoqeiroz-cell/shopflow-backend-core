import { randomUUID } from "crypto";
import { BadRequestError } from "../errors/AppError";

type CategoryProps = {
  id?: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export class Category {
  private constructor(
    public readonly id: string,
    public name: string,
    public readonly createdAt: Date,
    public updatedAt: Date
  ) {}

  static create(props: CategoryProps) {
    const name = props.name.trim();

    if (name.length < 3) {
      throw new BadRequestError("Category name must contain at least 3 characters");
    }

    const now = new Date();

    return new Category(
      props.id ?? randomUUID(),
      name,
      props.createdAt ?? now,
      props.updatedAt ?? now
    );
  }

  rename(name: string) {
    const normalizedName = name.trim();

    if (normalizedName.length < 3) {
      throw new BadRequestError("Category name must contain at least 3 characters");
    }

    this.name = normalizedName;
    this.updatedAt = new Date();
  }
}
