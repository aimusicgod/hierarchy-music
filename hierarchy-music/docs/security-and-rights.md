# Security and content rights

## Publication

`isPublishable` in `lib/rights.ts` is the single gate. An item needs an owner, a legal basis, a named approver and an approval date. It is withheld when rights expired, a takedown is set, or the territory is not covered. Broadcast rights are checked separately.

Demonstration content never passes when `VERCEL_ENV=production`, whatever other settings say, and `/demo/*` files answer 404 there. Previews carry a label on every page and are hidden from search engines.

## Known limits

- The visitor's territory is not detected yet, so an item limited to certain countries stays hidden everywhere.
- Most pages are built ahead of time. Until the catalogue moves to a content service, an expiry or takedown takes effect at the next deployment.
- Forms have validation, length limits and a bot trap but no rate limit. Add one before opening them.
- The content security policy blocks framing, foreign form targets and plugins. It does not yet restrict scripts.

## Boundaries

This repository holds no internal system, credential, evaluation or contract. Artist Access is an entry page with no sign-in. Future connections go through a separately reviewed service that exposes approved public data only.

Comments, reporting and blocking are demonstrations. Opening them needs accounts, storage, a human moderation queue and an audit log first.
