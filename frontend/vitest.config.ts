import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["src/modules/ai-demo/**/*.test.{ts,tsx}"],
    setupFiles: ["src/modules/ai-demo/test/setup.ts"],
  },
});
