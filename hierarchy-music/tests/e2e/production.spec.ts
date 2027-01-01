import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const invented = /Amara Cole|Leo Whitfield|Kira Sandoval|Winter Showcase|Studio Night/;
for (const path of ["/", "/videos", "/tv", "/discover", "/songs", "/library", "/artists", "/services", "/about", "/submit", "/contact", "/artist-access"])
  test(`${path} shows no demonstration content in production`, async ({ page }) => {
    await page.goto(path); await expect(page.locator("h1").first()).toBeVisible();
    expect(await page.content()).not.toMatch(invented); expect(await page.content()).not.toContain("/demo/");
    await expect(page.locator(".demo-bar, .now-tag, .player, audio")).toHaveCount(0);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
  });
test("demonstration files and profiles are not served in production", async ({ request }) => {
  for (const p of ["/demo/stage.webp", "/demo/booth-wide.mp4", "/demo/song-1.m4a", "/artists/amara-cole"]) expect((await request.get(p)).status(), p).toBe(404);
});
test("production is indexable and lists its pages", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("sitemap.xml"); expect(await (await request.get("/sitemap.xml")).text()).toContain("/about");
});
test("the watch address leads to the channel page", async ({ page }) => { await page.goto("/watch"); await expect(page).toHaveURL(/\/tv$/); });
