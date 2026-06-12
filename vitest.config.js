import { defineConfig } from "vitest/config";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
  },
  resolve: {
    alias: [
      {
        find: /^#api\/(.+)/,
        replacement: path.resolve(__dirname, "api") + "/$1",
      },
      {
        find: /^#middleware\/(.+)/,
        replacement: path.resolve(__dirname, "middleware") + "/$1",
      },
      {
        find: /^#utils\/(.+)/,
        replacement: path.resolve(__dirname, "utils") + "/$1",
      },
      {
        find: /^#db\/(.+)/,
        replacement: path.resolve(__dirname, "db") + "/$1",
      },
      { find: "#app", replacement: path.resolve(__dirname, "app.js") },
    ],
  },
});
