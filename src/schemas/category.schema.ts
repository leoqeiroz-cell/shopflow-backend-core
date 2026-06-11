import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().trim().min(3, "Category name must contain at least 3 characters")
});

export const updateCategorySchema = createCategorySchema;

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
