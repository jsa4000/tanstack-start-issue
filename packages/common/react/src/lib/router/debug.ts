import type { Router } from "@tanstack/react-router";

// biome-ignore lint/suspicious/noExplicitAny: skip for debugging
type AnyRouter = Router<any, any, any, any, any>;

export function debugRouterEvents<T extends AnyRouter>({ router, enabled = true }: { router: T; enabled?: boolean }) {
  if (!enabled) return;
  const log = (...args: unknown[]) =>
    args.length > 0 && console.debug("[ROUTER] Event :", ...args, { isServer: isServer() });
  router.subscribe("onBeforeLoad", log);
  router.subscribe("onBeforeNavigate", log);
  router.subscribe("onBeforeRouteMount", log);
  router.subscribe("onLoad", log);
  router.subscribe("onRendered", log);
  router.subscribe("onResolved", log);
}

const isServer = () => typeof window !== "undefined";
