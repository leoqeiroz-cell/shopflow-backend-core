import { z } from "zod";

export const paramsSchema = z.object({
  id: z.string().uuid("ID must be a valid UUID")
});

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int("Page must be an integer").positive("Page must be positive").default(1),
  size: z.coerce
    .number()
    .int("Size must be an integer")
    .positive("Size must be positive")
    .max(100, "Size must be less than or equal to 100")
    .default(10)
});

export type ParamsInput = z.infer<typeof paramsSchema>;
export type PaginationQueryInput = z.infer<typeof paginationQuerySchema>;
