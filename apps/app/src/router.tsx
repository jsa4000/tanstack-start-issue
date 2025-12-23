import { createQueryClient, debugRouterEvents } from "@repo/common-react";
import { createRouter as createBaseRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { setupRouter } from "./lib/client";
// Import the generated route tree
import { routeTree } from "./routeTree.gen";

// Initialize Router
setupRouter(routeTree);

// NOTE: Tanstack will call getRouter during SSR to create the router instance
// This method runs on client-side
export const getRouter = () => {
  // NOTE: Server must be running (dev mode) to generate the route tree at runtime
  const router = createBaseRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
    defaultPendingMs: 200,
    defaultPreloadDelay: 100,
    defaultPreloadStaleTime: 0,
  });

  // Update router context with the queryClient that has router reference
  const queryClient = createQueryClient({ router });
  router.update({ context: { queryClient } });

  // NOTE: Automate SSR dehydration/hydration and streaming between TanStack Router and TanStack Query
  // https://github.com/TanStack/router/pull/3460/files
  setupRouterSsrQueryIntegration({ router, queryClient, handleRedirects: true, wrapQueryClient: true });

  debugRouterEvents({ router, enabled: false });

  return router;
};

declare module "@tanstack/react-router" {
  // biome-ignore lint/style/useConsistentTypeDefinitions: Module declaration
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
