/** biome-ignore-all lint/style/noProcessEnv: Skip */
import { createEnv } from "@repo/common-react";
import { z } from "zod";

export const env = createEnv({
  server: {
    NODE_ENV: z.enum(["development", "production"]).default("development"),
    DEBUG_ENABLED: z.stringbool().default(false),
  },
  clientPrefix: "VITE_",
  client: {
    VITE_APP_TITLE: z.string().min(1).optional(),
    VITE_GOOGLE_ANALYTICS_ID: z.string().default("G-1234567890"),
  },
  runtimeEnv: {
    ...process.env,
    VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
    VITE_GOOGLE_ANALYTICS_ID: import.meta.env.VITE_GOOGLE_ANALYTICS_ID,
  },
  emptyStringAsUndefined: true,
});
