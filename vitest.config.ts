import { defineConfig } from "vitest/config";
export default defineConfig({
  test: {
    include: [
      "apps/**/src/**/*.{test,spec}.{js,ts,tsx}",
      "packages/**/src/**/*.{test,spec}.{js,ts,tsx}",
    ],
  },
});
