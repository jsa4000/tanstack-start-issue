import { createMiddleware } from "@tanstack/react-start";
import { env } from "../lib/env";
import { getFunctionName } from "../lib/functions";

const WHITELIST_ROUTES = ["/api/"];

export const loggerRequestMiddleware = createMiddleware().server(async ({ next, context, request }) => {
  try {
    if (
      !env.DEBUG_ENABLED ||
      env.NODE_ENV === "production" ||
      !WHITELIST_ROUTES.some((route) => request.method.includes(route))
    )
      return next();

    const startDate = new Date();
    console.log("[MIDDLEWARE REQUEST] Middleware Start:", { context, request, startDate: startDate.toISOString() });
    const result = await next();
    const endDate = new Date();
    console.log("[MIDDLEWARE REQUEST] Middleware End:", {
      context,
      request,
      response: result.response,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      durationMs: new Date(endDate.getTime() - startDate.getTime()).getMilliseconds(),
    });
    return result;
  } catch (error) {
    console.error("[MIDDLEWARE REQUEST] Middleware Error", error);
    throw error;
  }
});

export const loggerFunctionMiddleware = createMiddleware({ type: "function" }).server(
  async ({ next, context, functionId }) => {
    const name = getFunctionName(functionId);
    try {
      if (!env.DEBUG_ENABLED || env.NODE_ENV === "production") return next();

      const startDate = new Date();
      console.log("[MIDDLEWARE FUNCTION] Middleware Start:", {
        name,
        context,
        startDate: startDate.toISOString(),
      });
      const result = await next();
      const endDate = new Date();
      console.log("[MIDDLEWARE FUNCTION] Middleware End:", {
        name,
        context,
        // biome-ignore lint/suspicious/noExplicitAny: Need to log result
        response: (result as any).result,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        durationMs: new Date(endDate.getTime() - startDate.getTime()).getMilliseconds(),
      });
      return result;
    } catch (error) {
      console.error("[MIDDLEWARE FUNCTION] Middleware Error", {
        name,
        context,
        error,
      });

      throw error;
    }
  }
);
