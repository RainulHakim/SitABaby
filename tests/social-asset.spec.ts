import { test } from "@playwright/test";

// Not a test: regenerates public/og-image.png from public/og-image.svg.
// Run it on purpose with `npm run og:render`; it is skipped in the normal suite.
test("render social card", async ({ page }) => {
  test.skip(!process.env.RENDER_OG, "run with npm run og:render");
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.goto("/og-image.svg");
  await page.screenshot({ path: "public/og-image.png" });
});
