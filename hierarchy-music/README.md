# Hierarchy Music website

The public website hierarchymusic.ai: front page, Watch and Discover (prelaunch), About, Our Founder, Our Business, Services, Partnerships, Request an Invite, Contact, Terms and Privacy. Next.js App Router, React, TypeScript, plain CSS, hosted on Vercel. Every merge into `main` updates the live site.

    npm ci
    cp .env.example .env.local
    npm run dev

| Command | What it does |
| --- | --- |
| `npm run typecheck` | TypeScript |
| `npm test` | Form rules, rate limit, permissions |
| `npm run build:preview && npm run build:prod && npm run test:e2e` | Browser and accessibility tests. Set `CHROMIUM_PATH` to use an installed Chromium |

## Good to know

- Forms send nowhere until `SUBMISSIONS_WEBHOOK_URL` is set. Until then production shows the TikTok application link.
- The form has a bot trap, length limits and a limit of five tries in ten minutes per address, kept in the memory of one server. Add a firewall rule at the host before a busy launch.
- Terms and Privacy must be published before the form opens.
- Artists and videos live in `lib/catalogue.ts`, with the permission for each use. The services, in the founder's words, live in `lib/business.ts`.
- The founder's story is in `content/founder-story.md`, its photos in `public/founder/`.
- `public/home/` holds the film and the portrait.
- `public/brand/` holds the official logo files. Do not redraw or recolor them.
- Partners are named in plain text, without logos.
