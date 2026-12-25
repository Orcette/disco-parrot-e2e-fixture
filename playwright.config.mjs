import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/browser",
  workers: 1,
  timeout: 60_000,
  reporter: [["list"], ["junit", { outputFile: "fba-junit.xml" }]],
  webServer: { command: "node e2e-serve.mjs", url: "http://127.0.0.1:56285/health", reuseExistingServer: false, timeout: 30_000 },
  use: { baseURL: "http://127.0.0.1:56285" },
});
