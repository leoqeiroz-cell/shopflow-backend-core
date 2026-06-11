import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(3, "Product name must contain at least 3 characters"),
  price: z.number().positive("Product price must be positive"),
  stock: z.number().int("Product stock must be an integer").min(0, "Product stock must be greater than or equal to zero"),
  categoryId: z.string().uuid("Category ID must be a valid UUID")
});

export const updateProductSchema = createProductSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: "At least one field must be provided" }
);

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
