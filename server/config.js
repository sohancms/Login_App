import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.join(__dirname, ".env");

function loadEnvFile() {
  if (!fs.existsSync(envPath)) return;

  const data = fs.readFileSync(envPath, "utf8");
  const lines = data.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();

    if (key && !process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

const ENV = {
  JWT_SECRET: process.env.JWT_SECRET || "dev_jwt_secret_change_me",
  ATLAS_URI: process.env.ATLAS_URI || "",
  EMAIL: process.env.EMAIL || "",
  PASSWORD: process.env.PASSWORD || "",
};

export default ENV;
