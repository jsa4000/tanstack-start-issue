import type { AnyRoute } from "@tanstack/react-router";

export function setupStart() {
  console.info("[START] Start is initializing...");

  console.info("[START] Start has been initialized.");
}

export function setupRouter(_routeTree: AnyRoute) {
  console.info("[ROUTER] Router is initializing...");

  console.info("[ROUTER] Router has been initialized.");
}
