import { createLoader } from "nuqs/server";

import {
  DEFAULT_FILTERS,
  DEFAULT_PAGE,
  DEFAULT_PER_PAGE,
  DEFAULT_SORT,
  FILTERS_KEY,
  PAGE_KEY,
  PAGE_SIZE_KEY,
  SORT_KEY,
} from "./constants";
import { parseAsFiltersState, parseAsInteger, parseAsSortingState } from "./parsers";

export * from "./constants";
export * from "./parsers";
export * from "./schemas";
export * from "./types";

// Pagination

// NOTE: For server-side Nuqs need functions exported from "nuqs/server" package
const searchParamParsers = {
  pageIndex: parseAsInteger.withDefault(DEFAULT_PAGE),
  pageSize: parseAsInteger.withDefault(DEFAULT_PER_PAGE),
  sort: parseAsSortingState().withDefault(DEFAULT_SORT),
  filters: parseAsFiltersState().withDefault(DEFAULT_FILTERS),
};

const searchParamUrlKeys = { pageIndex: PAGE_KEY, pageSize: PAGE_SIZE_KEY, sort: SORT_KEY, filters: FILTERS_KEY };

// NOTE: For server-side in Nuqs, there is no more options for routing, like history, shallow, etc...
// TODO: Consider using alternatives such as createSearchParamsCache (deeply nested Server Component)
export const getSearchParams = createLoader(searchParamParsers, { urlKeys: searchParamUrlKeys });
