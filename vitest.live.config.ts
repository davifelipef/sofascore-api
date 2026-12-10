import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "tests/live/**/*.live.test.ts"
    ],

    testTimeout: 60000,
    hookTimeout: 60000,

    fileParallelism: false,
    maxConcurrency: 1,
    retry: 0,
    bail: 1
  }
});