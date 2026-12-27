import { defineConfig, devices } from "@playwright/test";

// The automated tests (17.19). Two kinds, both run by Playwright:
//
//   logic    tests/logic: the rules in lib/, checked without a browser
//   desktop  tests/browser: real pages in a real browser, computer sized
//   phone    tests/browser/phone.test.ts: the same site, phone sized
//
// `npm run test:logic` needs nothing running. The browser tests open the
// built site, so `npm run test:browser` builds it first. How to run them is
// in README.md.

// Not 3000, so the tests never use a site already open for development.
const port = 3100;
const siteAddress = `http://localhost:${port}`;

// The logic tests on their own (`npm run test:logic`) need no site.
const needsSite = !process.argv.includes("--project=logic");

const isOnGitHub = process.env.CI !== undefined;

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.test.ts",
  // Every test starts with an empty browser, so they can run side by side.
  fullyParallel: true,
  // On GitHub, a test left as "only this one" is a mistake.
  forbidOnly: isOnGitHub,
  // No second tries: a test that only sometimes passes needs fixing.
  retries: 0,
  // Each check waits up to 10 seconds, so a slow computer, such as GitHub's,
  // has time to start a page. A quick one never waits that long.
  expect: { timeout: 10_000 },
  // On GitHub, the check's page also names each test that failed, and why.
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    ...(isOnGitHub ? [["github"] as const] : []),
  ],
  use: {
    baseURL: siteAddress,
    // Ghana, so dates and prices read as they do for shoppers.
    locale: "en-GH",
    timezoneId: "Africa/Accra",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "logic", testDir: "./tests/logic" },
    {
      name: "desktop",
      testDir: "./tests/browser",
      testIgnore: "phone.test.ts",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "phone",
      testDir: "./tests/browser",
      testMatch: "phone.test.ts",
      use: { ...devices["Pixel 7"] },
    },
  ],
  webServer: needsSite
    ? { command: `npm run start -- --port ${port}`, url: siteAddress }
    : undefined,
});
