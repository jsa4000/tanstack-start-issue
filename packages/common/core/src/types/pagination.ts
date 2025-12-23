import z from "zod";

export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 5000;
export const DEFAULT_CURRENT_PAGE = 0;

export const paginationSchema = z.object({
  pageSize: z.number().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE).optional(),
  currentPage: z.number().min(0).max(Number.MAX_SAFE_INTEGER).default(DEFAULT_CURRENT_PAGE).optional(),
  sortBy: z
    .union([z.literal("createdAt"), z.literal("updatedAt"), z.string()])
    .default("createdAt")
    .optional(),
  sortDirection: z
    .union([z.literal("asc"), z.literal("desc")])
    .default("asc")
    .optional(),
});

export type Pagination = z.infer<typeof paginationSchema>;

export const pageSchema = <TSchema extends z.ZodTypeAny>(schema: TSchema) =>
  z.object({
    data: z.array(schema),
    page: z.number(),
    pageSize: z.number(),
    totalCount: z.number(),
  });
