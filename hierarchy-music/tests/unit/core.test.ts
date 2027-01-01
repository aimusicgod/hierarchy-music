import test from "node:test";
import assert from "node:assert/strict";
import { isPublishable } from "../../lib/rights.ts";
import { slots, onNow } from "../../lib/schedule.ts";
import { validate, submissionFields } from "../../lib/forms.ts";
import { channels, videos, artists } from "../../lib/demo.ts";

const ok = { owner: "Owner", basis: "Contract 1", territories: "worldwide" as const, broadcast: false, expires: null, approvedBy: "Editor", approvedAt: "2026-01-01" };
const now = new Date("2027-01-01");
const check = (rights: object | null, extra = {}) => isPublishable({ demo: false, rights: rights as never }, { demoAllowed: false, now, ...extra });

test("only approved, current, cleared content is publishable", () => {
  assert.equal(check(ok), true);
  assert.equal(check(null), false);
  assert.equal(check({ ...ok, approvedBy: null }), false);
  assert.equal(check({ ...ok, approvedAt: "2027-02-01" }), false);
  assert.equal(check({ ...ok, expires: "2026-12-31" }), false);
  assert.equal(check({ ...ok, takedown: true }), false);
  assert.equal(check({ ...ok, territories: ["US"] }), false);
  assert.equal(check({ ...ok, territories: ["US"] }, { territory: "US" }), true);
  assert.equal(check(ok, { forBroadcast: true }), false);
});
test("demonstration content needs an explicit switch", () => {
  for (const item of [...videos, ...artists]) {
    assert.equal(isPublishable(item, { demoAllowed: false }), false);
    assert.equal(isPublishable(item, { demoAllowed: true }), true);
  }
});
test("the guide has no gaps or overlaps", () => {
  const from = Date.parse("2027-01-01T20:10:00Z");
  for (const c of channels) {
    const s = slots(c, from, from + 4 * 3600_000);
    assert.ok(s[0].start <= from && s.at(-1)!.end >= from + 4 * 3600_000);
    s.slice(1).forEach((x, i) => assert.equal(x.start, s[i].end));
    const n = onNow(c, from); assert.ok(n.start <= from && n.end > from);
    c.programs.forEach((p) => assert.ok(videos.some((v) => v.slug === p.video)));
  }
});
test("submissions reject bad input", () => {
  const good = { role: "Artist", artist: "A", name: "B", email: "b@example.com", music: "https://example.com/a" };
  assert.deepEqual(validate(submissionFields, good), {});
  assert.ok(validate(submissionFields, { ...good, music: "javascript:alert(1)" }).music);
  assert.ok(validate(submissionFields, { ...good, email: "nope" }).email);
  assert.ok(validate(submissionFields, { ...good, artist: "" }).artist);
});
