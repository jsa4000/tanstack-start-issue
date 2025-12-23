import { MAX_PAGE_SIZE } from "@repo/common-core";
import z from "zod";

export const sortingItemSchema = z.object({
  id: z.string(),
  desc: z.boolean(),
});

export const filtersItemSchema = z.object({
  id: z.string(),
  value: z.union([z.string(), z.array(z.union([z.string(), z.number()])), z.number()]),
});

export const searchParamsSchema = z.object({
  pageIndex: z.number().min(0).max(Number.MAX_SAFE_INTEGER).optional(),
  pageSize: z.number().min(1).max(MAX_PAGE_SIZE).optional(),
  sort: sortingItemSchema.array().optional(),
  filters: filtersItemSchema.array().optional(),
  enrichMedia: z.boolean().optional(),
});

export type SearchParams = z.infer<typeof searchParamsSchema>;
