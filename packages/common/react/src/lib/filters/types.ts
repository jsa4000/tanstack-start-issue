export type ColumnDefBase = {
  id?: string;
  enableSorting?: boolean;
  enableColumnFilter?: boolean;
};

export type ColumnFiltersState = ColumnFilter[];
export type ColumnFilter = {
  id: string;
  value: unknown;
};

export type SortDirection = "asc" | "desc";
export type ColumnSort = {
  desc: boolean;
  id: string;
};
export type SortingState = ColumnSort[];

type HistoryOptions = "replace" | "push";

export type Options = {
  history?: HistoryOptions;
  scroll?: boolean;
  shallow?: boolean;
  throttleMs?: number;
  clearOnDefault?: boolean;
};

export type Updater<T> = T | ((old: T) => T);
