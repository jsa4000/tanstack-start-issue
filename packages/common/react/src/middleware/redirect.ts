import { isRedirect } from "@tanstack/react-router";
import { createMiddleware } from "@tanstack/react-start";

// TODO: Error handling middleware redirects using server functions and middleware
// https://github.com/TanStack/router/issues/4460
export const redirectFunctionMiddleware = createMiddleware({ type: "function" }).server(async ({ next }) => {
  const result = await next();
  if ("error" in result && isRedirect(result.error)) throw result.error;
  return result;
});
