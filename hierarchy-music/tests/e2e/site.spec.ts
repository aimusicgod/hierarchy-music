import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/videos", "/tv", "/discover", "/songs", "/library", "/account", "/artists", "/artists/amara-cole", "/services", "/about", "/submit", "/contact", "/artist-access", "/legal/terms", "/legal/privacy", "/missing"];
for (const path of pages) test(`${path} loads, fits and passes axe`, async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path);
  await expect(page.locator("h1").first()).toBeAttached();
  if (path === "/tv") await expect(page.getByRole("heading", { name: "Guide" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target + " " + n.any[0]?.message).slice(0, 4).join(" | ")}`)).toEqual([]);
  expect(errors).toEqual([]);
});

test("the demonstration label is on every page and search engines are kept out", async ({ page }) => {
  await page.goto("/"); await expect(page.getByText("Demonstration. Artists")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.getByText(/^LIVE$/i)).toHaveCount(0);
});

test("a video plays, switches shape, shows captions and resumes", async ({ page }) => {
  await page.goto("/videos?v=late-train-home");
  const video = page.locator("video");
  await expect(page.locator(".time")).toHaveText("0:00 / 0:30");
  await page.getByRole("button", { name: "Play Late Train Home" }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0.5);
  expect(await video.evaluate((v: HTMLVideoElement) => v.videoHeight > v.videoWidth)).toBe(true);
  await page.getByRole("button", { name: "Sideways" }).click();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.videoWidth > v.videoHeight)).toBe(true);
  await page.getByRole("button", { name: "Captions" }).click();
  expect(await video.evaluate((v: HTMLVideoElement) => v.textTracks[0].mode)).toBe("showing");
  await page.getByLabel("Position").fill("12");
  await page.getByRole("button", { name: "Play Late Train Home" }).click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("hm-library")!).progress["late-train-home"] ?? 0)).toBeGreaterThan(11);
  await page.reload();
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(11);
});

test("a video that cannot load says so and offers a retry", async ({ page }) => {
  await page.route("**/demo/*.mp4", (r) => r.abort());
  await page.goto("/videos"); await expect(page.getByRole("button", { name: "Try again" })).toBeVisible();
});

test("comments, replies and the report flow work on this device only", async ({ page, isMobile }) => {
  await page.goto("/videos");
  if (isMobile) await page.getByRole("button", { name: "Comments", exact: true }).click();
  await page.getByLabel("Add a comment").fill("Test words"); await page.getByRole("button", { name: "Post" }).click();
  await expect(page.getByText("Test words")).toBeVisible();
  await page.getByRole("button", { name: "Report the comment by riverlane" }).click();
  await expect(page.getByRole("heading", { name: "Report a comment" })).toBeFocused();
  await page.getByLabel("Spam or a scam").check(); await page.getByRole("button", { name: "Send report" }).click();
  await expect(page.getByText("nothing was sent")).toBeVisible();
  await page.getByRole("button", { name: "Hide comments from riverlane" }).click();
  await expect(page.getByText("Please release this version too.")).toHaveCount(0);
});

test("comments sit beside the video on desktop and on a sideways phone, and below it on an upright phone", async ({ page }) => {
  const place = async (w: number, h: number) => {
    await page.setViewportSize({ width: w, height: h }); await page.goto("/videos");
    const c = page.locator(".comments"), b = page.getByRole("button", { name: "Comments", exact: true });
    if ((await b.getAttribute("aria-expanded")) === "false" && w < 1000) await b.click();
    await expect(c).toBeVisible();
    const v = (await page.locator(".player").boundingBox())!, k = (await c.boundingBox())!;
    return { beside: k.x >= v.x + v.width, below: k.y >= v.y + v.height };
  };
  expect((await place(1440, 900)).beside).toBe(true);
  expect((await place(844, 390)).beside).toBe(true);
  expect((await place(390, 844)).below).toBe(true);
});

test("the guide works with arrow keys, tunes channels and keeps reminders", async ({ page }) => {
  await page.goto("/tv");
  const rows = page.locator(".guide-row");
  const first = rows.nth(0).locator(".block").first(); await first.focus();
  await page.keyboard.press("ArrowDown"); await expect(rows.nth(1).locator(".block").first()).toBeFocused();
  await page.keyboard.press("Enter"); await expect(page.locator(".tv-channel")).toContainText("Music Videos");
  await page.keyboard.press("ArrowRight"); await page.keyboard.press("Enter");
  const title = await page.locator(".tv-info h1").innerText();
  await page.getByRole("button", { name: "Add to reminders" }).click();
  await page.goto("/library"); await expect(page.getByText(title, { exact: true })).toBeVisible();
});

test("television joins the program in progress", async ({ page }) => {
  await page.goto("/tv"); await page.waitForTimeout(500); await expect(page.getByText("This video did not load")).toHaveCount(0);
  await page.getByRole("button", { name: /^Play Hierarchy Music TV/ }).click();
  await expect.poll(() => page.locator("video").evaluate((v: HTMLVideoElement) => !v.paused && v.readyState > 2)).toBe(true);
  await expect(page.getByLabel("Position")).toHaveCount(0);
});

test("music keeps playing between pages and stops when a video starts", async ({ page }) => {
  await page.goto("/songs"); await page.getByRole("button", { name: /Play Second Verse/ }).click();
  const audio = page.locator("audio");
  await expect.poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0.3);
  await page.locator(".media-nav").getByRole("link", { name: "Videos" }).click(); await expect(page).toHaveURL(/videos/);
  await expect(audio).toHaveJSProperty("paused", false);
  await page.getByRole("button", { name: /^Open player/ }).click();
  await page.getByRole("button", { name: "Keep this song" }).click();
  const big = page.locator(".play-main"); await big.focus(); await page.waitForTimeout(700); await expect(big).toBeFocused();
  await page.locator(".now").getByRole("button", { name: "Next song" }).click(); await expect(page.locator("#now-h")).toHaveText("Salt and Static");
  await page.keyboard.press("Escape");
  await page.locator(".big-play").click();
  await expect(audio).toHaveJSProperty("paused", true);
});

test("discover filters, searches and recovers from no results", async ({ page }) => {
  await page.goto("/discover"); await page.getByRole("button", { name: "Interviews" }).click();
  await expect(page.locator(".card")).toHaveCount(1);
  await page.getByLabel("Search videos, artists and songs").fill("zzz"); await expect(page.getByText("Nothing matches")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click(); await expect(page.getByText(/^Premiere:/)).toBeVisible();
});

test("the submission form reports errors, keeps answers and never claims delivery", async ({ page }) => {
  await page.goto("/submit"); await page.getByLabel("Artist name").fill("Test Artist");
  await page.getByRole("button", { name: "Submit for consideration" }).click();
  await expect(page.locator(".field-error").first()).toBeVisible(); await expect(page.getByLabel("Artist name")).toHaveValue("Test Artist");
  await page.getByLabel("Who is submitting").selectOption("Artist"); await page.getByLabel("Your name").fill("Test"); await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Link to your music").fill("https://example.com/music");
  await page.getByRole("button", { name: "Submit for consideration" }).click();
  await expect(page.getByRole("alert").filter({ hasText: /nothing was sent|not been sent|not connected/i })).toBeVisible();
  await expect(page.getByText("Received")).toHaveCount(0);
});

test("the menu and skip link work from the keyboard", async ({ page, isMobile }) => {
  await page.goto("/"); await page.keyboard.press("Tab"); await expect(page.getByText("Skip to content")).toBeFocused();
  if (!isMobile) return;
  await page.getByRole("button", { name: "Open menu" }).click(); await expect(page.getByRole("link", { name: "Services" }).first()).toBeVisible();
  await page.keyboard.press("Escape"); await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("every page reflows at 320 pixels, the width of a 400 percent zoom", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of pages) { await page.goto(path); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), path).toBeLessThanOrEqual(0); }
});

test("the ident plays silently, rests on the logo, and can be paused, replayed and heard", async ({ page, isMobile }) => {
  await page.goto("/"); const v = page.locator(".ident video");
  await expect(v).toHaveAttribute("src", isMobile ? "/ident/vertical.mp4" : "/ident/wide.mp4");
  await expect.poll(() => v.evaluate((x: HTMLVideoElement) => x.currentTime)).toBeGreaterThan(0.3); await expect(v).toHaveJSProperty("muted", true);
  await page.getByRole("button", { name: "Pause the ident" }).click(); await expect(v).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "Turn ident sound on" }).click(); await expect(v).toHaveJSProperty("muted", false); await expect(v).toHaveJSProperty("paused", false);
  await v.evaluate((x: HTMLVideoElement) => { x.currentTime = x.duration - 0.2; }); await expect(v).toHaveJSProperty("ended", true);
  await expect(page.getByRole("button", { name: "Play the ident" })).toBeVisible();
});
test("the ident does not start by itself when reduced motion is on", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto("/"); await page.waitForTimeout(1200);
  await expect(page.locator(".ident video")).toHaveJSProperty("paused", true);
});
test("visiting the homepage does not stop the music", async ({ page }) => {
  await page.goto("/songs"); await page.getByRole("button", { name: /Play Second Verse/ }).click(); const a = page.locator("audio");
  await expect.poll(() => a.evaluate((x: HTMLAudioElement) => x.currentTime)).toBeGreaterThan(0.2);
  await page.getByRole("link", { name: "Hierarchy Music, home" }).click(); await expect(page.locator(".ident video")).toBeVisible(); await page.waitForTimeout(800);
  await expect(a).toHaveJSProperty("paused", false);
});
