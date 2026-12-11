import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    locale: "nl-NL",
    baseURL: process.env.PRODUCTION_URL || "http://127.0.0.1:4173",
    trace: "retain-on-failure",
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
      : undefined,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: process.env.PRODUCTION_URL
    ? undefined
    : [
        {
          command: "npm run dev -- --port 4173",
          url: "http://127.0.0.1:4173",
          reuseExistingServer: !process.env.CI,
        },
        {
          // Use a separate Vite mode so both test servers can run concurrently.
          command: "npm run dev -- --port 4174 --mode e2e-account",
          url: "http://127.0.0.1:4174",
          reuseExistingServer: !process.env.CI,
          env: { VITE_ACCOUNT_API_URL: "/api" },
        },
      ],
});
