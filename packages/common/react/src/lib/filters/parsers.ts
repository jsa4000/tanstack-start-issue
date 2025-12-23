import { createParser } from "nuqs/server";
import { z } from "zod";
import { filtersItemSchema, sortingItemSchema } from "./schemas";
import type { ColumnFilter, ColumnSort } from "./types";

export const parseAsSortingState = (columnIds?: string[] | Set<string>) => {
  const validKeys = columnIds ? (columnIds instanceof Set ? columnIds : new Set(columnIds)) : null;

  return createParser({
    parse: (value) => {
      try {
        const parsed = JSON.parse(value);
        const result = z.array(sortingItemSchema).safeParse(parsed);

        if (!result.success) return null;

        // Check if all items have valid keys
        const filtered = result.data.filter((item) => !validKeys || validKeys.has(item.id));

        return filtered as ColumnSort[];
      } catch {
        return null;
      }
    },
    serialize: (value) => JSON.stringify(value),
    eq: (a, b) =>
      a.length === b.length && a.every((item, index) => item.id === b[index]?.id && item.desc === b[index]?.desc),
  });
};

export const parseAsFiltersState = (columnIds?: string[] | Set<string>) => {
  const validKeys = columnIds ? (columnIds instanceof Set ? columnIds : new Set(columnIds)) : null;

  return createParser({
    parse: (value) => {
      try {
        const parsed = JSON.parse(value);
        const result = z.array(filtersItemSchema).safeParse(parsed);

        if (!result.success) return null;

        // Check if all items have valid keys
        const filtered = result.data.filter((item) => !validKeys || validKeys.has(item.id));

        return filtered as ColumnFilter[];
      } catch {
        return null;
      }
    },
    serialize: (value) => JSON.stringify(value),
    eq: (a, b) =>
      a.length === b.length && a.every((item, index) => item.id === b[index]?.id && item.value === b[index]?.value),
  });
};

export { parseAsInteger } from "nuqs";
