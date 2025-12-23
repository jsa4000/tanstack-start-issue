import { MutationCache, QueryCache, QueryClient, type QueryClientConfig, type QueryKey } from "@tanstack/react-query";

declare module "@tanstack/react-query" {
  // biome-ignore lint/style/useConsistentTypeDefinitions: Module declaration
  interface Register {
    mutationMeta: {
      invalidates?: QueryKey | "all";
      invalidateRoute?: boolean;
      successMessage?: string;
      errorMessage?: string;
    };
  }
}

export interface CreateQueryClientOptions extends QueryClientConfig {
  router?: {
    invalidate: () => Promise<void>;
  };
}

export function createQueryClient(config?: CreateQueryClientOptions) {
  console.debug("[QUERY] Creating QueryClient");
  const queryClient = new QueryClient({
    defaultOptions: {
      ...config?.defaultOptions,
      queries: {
        //staleTime: 1000 * 60 * 5, // The time in milliseconds after data is considered stale
        staleTime: 0, // By default there is no stale time
        retry: 0,
        refetchOnWindowFocus: false,
        ...config?.defaultOptions?.queries,
      },
      mutations: {
        retry: 0,
        ...config?.defaultOptions?.mutations,
      },
    },
    queryCache: new QueryCache({
      onError: (error, query) => {
        console.debug("[QUERY] Query error:", { error, query });
      },
      onSuccess: (data, query) => {
        console.debug("[QUERY] Query successful:", { data, query });
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, query) => {
        console.debug("[QUERY] Mutation error:", { error, query });
      },
      onSuccess: (_data, _variables, _context, mutation) => {
        console.debug("[QUERY] Mutation successful:", mutation);
      },
      onSettled: async (_data, _error, _variables, _onMutateResult, mutation) => {
        console.debug("[QUERY] Mutation settled:", mutation);
        const queryKey = mutation.meta?.invalidates;
        if (queryKey) {
          const params = queryKey === "all" ? undefined : { queryKey };
          await queryClient.invalidateQueries(params);
        }
        if (mutation.meta?.invalidateRoute && config?.router) {
          await config.router.invalidate();
        }
      },
    }),
    ...config,
  });
  return queryClient;
}

export {
  infiniteQueryOptions,
  keepPreviousData,
  mutationOptions,
  queryOptions,
  useInfiniteQuery,
  useMutation,
  useQueries,
  useQuery,
  useSuspenseInfiniteQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";
