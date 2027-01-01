# Hierarchy Music website

Corporate site and entertainment experience for hierarchymusic.ai. Next.js App Router, React, TypeScript and plain CSS, hosted on Vercel.

## Run it

    npm ci
    cp .env.example .env.local
    npm run dev

| Command | What it does |
| --- | --- |
| `npm run typecheck` | TypeScript |
| `npm test` | Rights gate, schedule and form rules |
| `npm run build:demo && npm run build:prod && npm run test:e2e` | Browser tests against a demonstration build and a production build. Set `CHROMIUM_PATH` to use an installed Chromium |

## Where things are

- `app/` pages. White pages are corporate, black pages are entertainment.
- `components/` players, guide, comments, library, forms.
- `lib/content.ts` the only way pages get artists, videos, songs and channels. It applies `lib/rights.ts`.
- `lib/demo.ts` invented content, shown only with a label. See [security and rights](docs/security-and-rights.md).
- `lib/schedule.ts` turns channel programs into a guide in the visitor's time zone.
- `lib/library.ts` the fan library, kept in the browser until fan accounts exist.

## What is real and what is not

| Area | State |
| --- | --- |
| Corporate pages, navigation, metadata, redirects | Complete, pending copy approval |
| Video, television and music players, guide, library on this device | Working, with demonstration media only |
| Comments, replies, likes, reporting | Prototype. Nothing leaves the browser |
| Submission and inquiry forms | Complete, but closed until a destination is configured |
| Reminders | Listed in the library. No alerts are sent |
| Live channel, fan accounts, Artist Access sign-in, moderation, content management, invitations | Not built |
| Terms and privacy | Placeholders. Legal text is needed |

More: [design system](docs/design-system.md), [assets](docs/assets.md), [deployment](docs/deployment.md).
