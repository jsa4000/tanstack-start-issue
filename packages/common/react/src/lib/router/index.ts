import type { QueryClient } from "@tanstack/react-query";

export {
  type AnyRedirect,
  type ErrorComponentProps,
  isNotFound,
  isRedirect,
  type NotFoundRouteProps,
  notFound,
  type ParsedLocation,
  redirect,
  rootRouteId,
  useLocation,
  useNavigate,
  useRouter,
  useSearch,
} from "@tanstack/react-router";
export * from "./debug";

export type RouterContext = {
  queryClient?: QueryClient;
};

export * from "./health";
