import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Parallel runs against the dev server (cold image/WebGL work) regularly exceed the 30s default.
  timeout: 120_000,
  testDir: "tests",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:4321" },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["iPhone 13"], browserName: "chromium" } },
  ],
  webServer: {
    command: "npx astro dev --port 4321",
    url: "http://localhost:4321",
    reuseExistingServer: true,
  },
});
