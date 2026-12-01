import path from "node:path";
import { defineConfig } from "vitest/config";

// Tests exercise the pure modules behind the forms, so they need the same `@/`
// alias the application uses and nothing else.
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(process.cwd(), "src") }
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"]
  }
});
