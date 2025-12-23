import { handleUncaughtExceptions } from "@repo/common-core";

// Initialize Instrumentation
export function setupServer() {
  console.info("[SERVER] Server is initializing...");

  // Handle uncaught exceptions
  handleUncaughtExceptions();

  console.info("[SERVER] Server has been initialized.");
}
