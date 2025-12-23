import type z from "zod";

export function parseSchema<T extends z.ZodTypeAny, V extends z.infer<T>>(schema: T, data: unknown, defaultValue: V): V;

export function parseSchema<T extends z.ZodTypeAny, V extends z.infer<T>>(
  schema: T,
  data: unknown,
  defaultValue?: undefined
): V | null;

export function parseSchema<T extends z.ZodTypeAny, V extends z.infer<T>>(
  schema: T,
  data: unknown,
  defaultValue?: V
): V | null {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error("[SCHEMA] Schema validation failed", result.error);
    return defaultValue ?? null;
  }
  return result.data as V;
}
