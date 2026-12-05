import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.E2E_BASE_URL ?? "http://127.0.0.1:8188";

export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL,
    ...devices["Desktop Chrome"],
    // Shop-floor PCs are the deployment target; 1366x768 is the acceptance
    // viewport, not an afterthought. Wide layout keeps a regression lane.
    viewport: { width: 1366, height: 768 },
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "shop-floor" },
    { name: "wide-regression", use: { viewport: { width: 1920, height: 1080 } } },
  ],
});
