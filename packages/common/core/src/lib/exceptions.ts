export function handleUncaughtExceptions() {
  // add this handler before emitting any events
  process.on("uncaughtException", (err) => {
    console.error("[GLOBAL] Uncaught Exception", err);
  });
}
