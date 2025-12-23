import fs from "node:fs";
import path from "node:path";

function renameEnvFile() {
  const envPath = path.resolve(process.cwd(), ".env");
  const envExamplePath = path.resolve(process.cwd(), ".env.example");

  // Rename .env.example to .env if .env does not exist
  if (!fs.existsSync(envPath) && fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
  }
}

// biome-ignore lint/style/noProcessEnv: skip
if (process.env.NODE_ENV !== "production") {
  renameEnvFile();
}
