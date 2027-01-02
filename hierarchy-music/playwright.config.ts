import { defineConfig, devices } from "@playwright/test";
// Run `npm run build:preview && npm run build:prod` first. Preview and production builds are tested side by side.
const exe = process.env.CHROMIUM_PATH ? { launchOptions: { executablePath: process.env.CHROMIUM_PATH } } : {};
const preview = "http://localhost:3101", prod = "http://localhost:3102";
export default defineConfig({
  testDir: "tests/e2e", fullyParallel: true, workers: 3, reporter: "list",
  projects: [
    { name: "desktop", testIgnore: /production/, use: { ...devices["Desktop Chrome"], baseURL: preview, viewport: { width: 1440, height: 900 }, ...exe } },
    { name: "phone", testIgnore: /production/, use: { ...devices["Pixel 7"], baseURL: preview, ...exe } },
    { name: "production", testMatch: /production/, use: { ...devices["Desktop Chrome"], baseURL: prod, ...exe } },
  ],
  webServer: [
    { command: "PREVIEW=1 NEXT_DIST_DIR=.next-preview npx next start -p 3101", url: preview, reuseExistingServer: true },
    { command: "VERCEL_ENV=production NEXT_DIST_DIR=.next-prod npx next start -p 3102", url: prod, reuseExistingServer: true },
  ],
});
