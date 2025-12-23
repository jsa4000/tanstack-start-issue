import { analyticsFunctionMiddleware } from "@repo/analytics";
import { loggerFunctionMiddleware, loggerRequestMiddleware, redirectFunctionMiddleware } from "@repo/common-react";
import { createStart } from "@tanstack/react-start";
import { setupStart } from "./lib/client";

// Initialize Start
setupStart();

export const startInstance = createStart(() => ({
  requestMiddleware: [loggerRequestMiddleware],
  functionMiddleware: [redirectFunctionMiddleware, analyticsFunctionMiddleware(), loggerFunctionMiddleware],
  defaultSsr: true,
}));
