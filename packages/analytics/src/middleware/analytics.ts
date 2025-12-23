import { createMiddleware, getFunctionName } from "@repo/common-react";
import { sendEvent } from "../lib/analytics";
import type { Action, Category } from "../types";

export const analyticsFunctionMiddleware = (
  params: { category?: Category; action?: Action; label?: string; tags?: object[] } = {}
) =>
  createMiddleware({ type: "function" }).client(({ next, functionId }) => {
    const { category = "custom", action = "function_call", label, tags = [] } = params;
    sendEvent(category, action, label || getFunctionName(functionId), ...tags);
    return next();
  });
