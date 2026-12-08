import { defineConfig } from "@playwright/test";

// End-to-end tests: `npm run test:e2e`.
// They run in the installed Google Chrome (Playwright's own browsers are never downloaded) against a
// production build that this config builds and starts on port 3210, then stops.
// E2E_PORT moves it to another port, for when 3210 is in use by a copy of the site that someone is looking at.
const PORT = Number(process.env.E2E_PORT) || 3210;

export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "test-results",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  timeout: 60_000,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Always a fresh build, so a stale server on the port fails loudly and is never tested by mistake.
    // While writing tests, E2E_REUSE_SERVER=1 uses a server that is already running on the port.
    reuseExistingServer: process.env.E2E_REUSE_SERVER === "1",
    timeout: 240_000,
    env: { NEXT_TELEMETRY_DISABLED: "1" },
  },
});
