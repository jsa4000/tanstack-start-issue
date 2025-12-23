import { DEFAULT_PAGE, DEFAULT_PER_PAGE, PAGE_KEY, PAGE_SIZE_KEY } from "./constants";
import { parseAsInteger } from "./parsers";
import type { ColumnDefBase, ColumnFilter } from "./types";

export * from "./constants";
export * from "./parsers";
export * from "./schemas";
export * from "./types";

// Pagination

export const paginationParsers = {
  pageIndex: parseAsInteger.withDefault(DEFAULT_PAGE),
  pageSize: parseAsInteger.withDefault(DEFAULT_PER_PAGE),
};

export const paginationUrlKeys = { pageIndex: PAGE_KEY, pageSize: PAGE_SIZE_KEY };

export function getColumnFilter(key: string, value: unknown): ColumnFilter[] {
  return [
    {
      id: key,
      value,
    },
  ];
}

export function getFilterOrDefault<T>(columnId: string, defaultValue: T, filters: ColumnFilter[] | null) {
  return (filters?.find((f) => f.id === columnId)?.value as string) || defaultValue;
}

export function updateFilters<T>(
  value: T,
  columnId: string,
  filters: ColumnFilter[] | null,
  onFiltersChange: (values: ColumnFilter[] | null) => void
) {
  const prev = filters?.filter((f) => f.id !== columnId) || [];
  onFiltersChange([...prev, { id: columnId, value }]);
}

export function getSortableColumnIds(columns: ColumnDefBase[]): Set<string> {
  return new Set(
    columns
      .filter((column) => column.enableSorting)
      .map((column) => column.id)
      .filter(Boolean) as string[]
  );
}

export function getFilterableColumnIds(columns: ColumnDefBase[]): Set<string> {
  return new Set(
    columns
      .filter((column) => column.enableColumnFilter)
      .map((column) => column.id)
      .filter(Boolean) as string[]
  );
}

export { useQueryState, useQueryStates } from "nuqs";
// NOTE: Tanstack Router adapter for Nuqs does not work
export { NuqsAdapter } from "nuqs/adapters/react";
