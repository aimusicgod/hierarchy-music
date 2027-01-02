import { expect, test } from "@playwright/test";
test("production takes requests through TikTok until the form has a destination", async ({ page }) => {
  await page.goto("/request-invite"); await expect(page.locator("form")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Request on TikTok" })).toHaveAttribute("href", "https://www.tiktok.com/t/ZThEgupyg/");
});
test("partners are named in plain text, without logos", async ({ page }) => {
  await page.goto("/"); const list = page.locator(".credentials"); await expect(list).toContainText("Official TikTok LIVE Partner"); await expect(list).toContainText("AWS Partner"); await expect(list.locator("img, svg")).toHaveCount(0);
});
test("production is indexable and lists its pages", async ({ request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("sitemap.xml"); expect(await (await request.get("/sitemap.xml")).text()).toContain("/request-invite");
});
test("the founder page shows the whole story with its photos", async ({ page }) => {
  await page.goto("/founder"); await expect(page.locator(".chapter")).toHaveCount(9); await expect(page.locator("main img[src^='/founder/']")).toHaveCount(6); await expect(page.getByText("Professional profile")).toBeVisible();
});
test("every page in the sitemap loads", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text(), paths = [...xml.matchAll(/<loc>https:\/\/[^/<]+([^<]*)/g)].map((m) => m[1] || "/"); expect(paths.length).toBe(11);
  for (const p of [...paths, "/terms", "/privacy"]) { const r = await request.get(p); expect(r.status(), p).toBe(200); expect(await r.text(), p).not.toMatch(/ai-driven/i); }
});
test("search engines get the approved titles and founder data", async ({ page }) => {
  await page.goto("/"); await expect(page).toHaveTitle("Hierarchy Music | The Next Era of Music Television"); await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", /hierarchymusic\.ai/);
  await page.goto("/founder"); await expect(page).toHaveTitle("Vernica Serjilus | Founder & CEO of Hierarchy Music");
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText()); expect(data["@type"]).toBe("Person"); expect(data.sameAs).toContain("https://www.vernicaserjilus.com");
});
test("security headers are present", async ({ request }) => {
  const h = (await request.get("/")).headers(); for (const k of ["content-security-policy", "strict-transport-security", "x-content-type-options", "referrer-policy"]) expect(h[k], k).toBeTruthy(); expect(h["x-powered-by"]).toBeUndefined();
});
test("the front page has no featured video and the two business pages keep to their purpose", async ({ page }) => {
  for (const p of ["/", "/discover/vernica-serjilus"]) { await page.goto(p); await expect(page.getByText("DRTY DIANA")).toHaveCount(0); }
  await page.goto("/our-business"); await expect(page.locator("h1")).toHaveText("An Integrated Entertainment Ecosystem."); await expect(page.getByText(/in development|operating today/i)).toHaveCount(0);
  await page.goto("/services"); await expect(page.locator("h1")).toHaveText("Beyond the Music."); await expect(page.locator(".services dt")).toHaveCount(12); await expect(page.getByText(/in development|operating today/i)).toHaveCount(0);
});
