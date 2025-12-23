import type { ColumnFilter, ColumnSort, Options } from "./types";

// Query Options
export const DEBOUNCE_MS = 500;
export const THROTTLE_MS = 120;

export const QUERY_OPTIONS: Options = {
  // History: Setting it to "replace" will replace the current history entry
  history: "replace",
  // Shallow: Setting it to false will trigger a network request to the server with
  // the updated querystring. This is equivalent to the shallow option of the
  // Next.js router set to true.
  shallow: false,
  // The Next.js router scrolls to the top of the page on navigation updates,
  // which may not be desirable when updating the query string with local state.
  scroll: false,
  // https://nuqs.47ng.com/docs/options#clear-on-default
  clearOnDefault: false,
  // throttleMs send updates to the server maximum every specified milliseconds
  throttleMs: THROTTLE_MS,
  // startTransition:
};

// Pagination

export const PAGE_KEY = "pageIndex";
export const PAGE_SIZE_KEY = "pageSize";

// TODO: Create environment variables for the page size
export const DEFAULT_PAGE = 0;
export const DEFAULT_PER_PAGE = 10;

// Sorting

export const SORT_KEY = "sort";

export const DEFAULT_SORT: ColumnSort[] = [{ id: "createdAt", desc: true }];

//Filter
export const FILTERS_KEY = "filters";

export const DEFAULT_FILTERS: ColumnFilter[] = [];
