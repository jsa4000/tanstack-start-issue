import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import { setupServer } from "./lib/server";

// Initialize Server
setupServer();

// Create the TanStack Router instance with streaming SSR
// https://tanstack.com/router/v1/docs/framework/react/guide/ssr#streaming-ssr
const handler = createStartHandler(async ({ request, router, responseHeaders }) =>
  defaultStreamHandler({ request, router, responseHeaders })
);

export default {
  async fetch(request: Request): Promise<Response> {
    return await handler(request);
  },
};
