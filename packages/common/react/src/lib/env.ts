import { createEnv } from "@repo/common-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(["development", "production"]).default("development"),
    DEBUG_ENABLED: z.stringbool().default(false),
  },
  clientPrefix: "VITE_",
  client: {},
  // biome-ignore lint/style/noProcessEnv: Environment variables are needed
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
