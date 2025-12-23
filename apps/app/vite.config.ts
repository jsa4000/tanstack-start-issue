import { globSync } from "node:fs";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import copy from "rollup-plugin-copy";
import { defineConfig } from "vite";
import i18nextLoader from "vite-plugin-i18next-loader";
import viteTsConfigPaths from "vite-tsconfig-paths";

const config = defineConfig({
  build: {
    sourcemap: false,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      onwarn: handleRollupWarning,
    },
  },
  plugins: [
    devtools({ enhancedLogs: { enabled: false } }),
    viteTsConfigPaths({
      projects: ["./tsconfig.json"],
    }),
    tailwindcss(),
    tanstackStart(),
    viteReact({
      // TODO: Do not work with the current implementation of tanstack table
      // https://github.com/sadmann7/tablecn/issues/1020
      babel: {
        plugins: ["babel-plugin-react-compiler"],
      },
    }),
    nitro({ preset: "node-server" }),
  ],
});

type RollupWarning = {
  code?: string;
  message: string;
};

function handleRollupWarning(warning: RollupWarning, warn: (warning: RollupWarning) => void) {
  if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
  warn(warning);
}

export default config;
