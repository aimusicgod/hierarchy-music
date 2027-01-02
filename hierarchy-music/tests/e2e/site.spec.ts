import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const pages = ["/", "/watch", "/discover", "/discover/vernica-serjilus", "/about", "/founder", "/our-business", "/services", "/partnerships", "/request-invite", "/contact", "/terms", "/privacy", "/missing"];
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
for (const path of pages) test(`${path} loads, fits and passes axe`, async ({ page }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto(path); await expect(page.locator("h1")).toHaveCount(1);
  for (const width of [0, 320, 768]) { if (width) await page.setViewportSize({ width, height: 800 }); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0); }
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations.map((v) => v.id)).toEqual([]); expect(errors).toEqual([]);
});
test("every link on the site leads to a page", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const p of pages.slice(0, -1)) { await page.goto(p); for (const h of await page.locator("a[href^='/']").evaluateAll((a) => a.map((x) => x.getAttribute("href")!))) seen.add(h); }
  for (const h of seen) expect((await request.get(h)).status(), h).toBe(200);
});
test("the form reports errors, keeps answers and never claims delivery", async ({ page }) => {
  await page.goto("/request-invite"); await page.getByLabel("Artist name").fill("Test Artist"); const send = page.getByRole("button", { name: "Request an Invite" });
  await send.click(); await expect(page.locator(".field-error").first()).toBeVisible(); await expect(page.getByLabel("Artist name")).toHaveValue("Test Artist");
  for (const [l, v] of [["Professional email", "test@example.com"], ["Country and operating market", "US"], ["Music genre", "Pop"], ["Music portfolio", "https://example.com/music"], ["Professional background", "x"], ["Career objectives", "y"]]) await page.getByLabel(l).fill(v);
  await page.getByLabel(/I agree/).check(); await send.click();
  await expect(page.getByRole("alert").filter({ hasText: /nothing was sent/i })).toBeVisible(); await expect(page.getByText("has been received")).toHaveCount(0);
});
test("the menus and skip link work from the keyboard", async ({ page, isMobile }) => {
  await page.goto("/"); await page.keyboard.press("Tab"); await expect(page.getByText("Skip to content")).toBeFocused();
  const founder = page.locator("#main-nav").getByRole("link", { name: "Our Founder" });
  if (isMobile) { const menu = page.getByRole("button", { name: "Open menu" }); await menu.click(); await expect(founder).toBeVisible(); await page.keyboard.press("Escape"); await expect(menu).toBeFocused(); return; }
  const about = page.getByRole("button", { name: "About" }); await expect(founder).toBeHidden(); await about.press("Enter"); await expect(about).toHaveAttribute("aria-expanded", "true"); await expect(founder).toBeVisible();
  await page.keyboard.press("Escape"); await expect(founder).toBeHidden(); await expect(about).toBeFocused();
  await about.press("Enter"); await founder.click(); await expect(page).toHaveURL(/founder/); await expect(founder).toBeHidden();
});
test("the film plays silently and can be paused", async ({ page }) => {
  await page.goto("/"); const v = page.locator(".film video"); await expect(v).toHaveAttribute("src", "/home/wide.mp4");
  const box = (await v.boundingBox())!; expect(box.width / box.height).toBeCloseTo(16 / 9, 1); // shown whole on every screen
  await expect.poll(() => v.evaluate((x: HTMLVideoElement) => x.currentTime)).toBeGreaterThan(0.3); await expect(v).toHaveJSProperty("muted", true);
  await page.getByRole("button", { name: "Pause video" }).click(); await expect(v).toHaveJSProperty("paused", true); await expect(page.getByRole("button", { name: "Play video" })).toBeVisible();
});
test("the film does not start by itself when reduced motion is on", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/"); await page.waitForTimeout(800); await expect(page.locator(".film video")).toHaveJSProperty("paused", true);
});
