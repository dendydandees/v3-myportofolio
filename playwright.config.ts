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
    // Test the production build, not the dev server, so dist errors surface here instead of on Vercel.
    // Astro 7's preview daemonizes itself and exits, which Playwright reads as a dead server, so a
    // keeper process holds the foreground and the trap stops the preview daemon on exit.
    command:
      "npm run build && npx astro preview --port 4321 && trap 'npx astro preview stop >/dev/null 2>&1' EXIT TERM INT && node -e \"setInterval(() => {}, 60000)\"",
    url: "http://localhost:4321",
    reuseExistingServer: true,
    timeout: 300_000,
  },
});
