import test from "node:test";
import assert from "node:assert/strict";
import { validate, inviteFields } from "../../lib/forms.ts";
import { limiter } from "../../lib/limit.ts";
import { allowed } from "../../lib/catalogue.ts";
test("invite requests reject bad input", () => {
  const good = { artist: "A", email: "b@example.com", country: "US", genre: "Pop", portfolio: "https://example.com/a", background: "x", objectives: "y", consent: "yes" };
  assert.deepEqual(validate(inviteFields, good), {});
  for (const [k, v] of [["portfolio", "javascript:alert(1)"], ["email", "nope"], ["artist", ""], ["consent", ""], ["background", "x".repeat(2001)], ["video", "not a link"]]) assert.ok(validate(inviteFields, { ...good, [k]: v })[k], k);
});
test("the limiter stops the sixth try and forgets after ten minutes", () => {
  const ok = limiter(); for (let i = 0; i < 5; i++) assert.ok(ok("a", 0));
  assert.equal(ok("a", 1), false); assert.ok(ok("b", 1)); assert.ok(ok("a", 600_001));
});
test("a permission covers only its own use and its own dates", () => {
  const a = { by: "X", on: "2027-01-01", until: "2027-06-01", uses: ["likeness" as const] }, now = new Date("2027-02-01");
  assert.ok(allowed(a, "likeness", now)); assert.equal(allowed(a, "broadcast", now), false); assert.equal(allowed(a, "likeness", new Date("2027-07-01")), false); assert.equal(allowed(null, "likeness", now), false);
});
