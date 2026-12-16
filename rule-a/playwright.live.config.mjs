import { defineConfig } from "@playwright/test";

export default defineConfig({ testDir: ".", testMatch: "*.spec.mjs", retries: 0, workers: 1,
  reporter: [["json", { outputFile: "rule-a-report.json" }]],
  use: { channel: "chrome", headless: true, trace: "off", screenshot: "off", video: "off", baseURL: "http://127.0.0.1:47363" } });
