import { json } from "@tanstack/react-start";

type HealthCheckFn = () => Promise<unknown> | unknown;
type HealthExtension = Record<string, HealthCheckFn>;

export function healthRoute({ extensions = {} }: { extensions?: HealthExtension } = {}) {
  return async () => {
    const checks = {
      status: "OK",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      // biome-ignore lint/style/noProcessEnv: Skip
      version: process.env.npm_package_version,
      ...Object.fromEntries(await Promise.all(Object.entries(extensions).map(async ([key, fn]) => [key, await fn()]))),
    };

    return json(checks);
  };
}
