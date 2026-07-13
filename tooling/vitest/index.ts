import { defineConfig } from "vitest/config";

export const starterVitestConfig = defineConfig({
  test: {
    globals: true,
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
  },
});
