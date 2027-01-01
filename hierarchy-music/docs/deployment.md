# Deployment

| Environment | How | Content |
| --- | --- | --- |
| Development | `npm run dev` | Demonstration |
| Preview | Every pull request on Vercel | Demonstration, labelled, not indexed |
| Production | Merge to the production branch | Cleared content only |

The Vercel project must use this folder as its root and Node 20.9 or later. The framework changed from Create React App to Next.js, which `vercel.json` declares. If the dashboard overrides the build command or output folder, clear those overrides.

`SUBMISSIONS_WEBHOOK_URL` (https) opens the forms, and `SUBMISSIONS_WEBHOOK_TOKEN` is optional. Redeploy after changing either.

Before merging to production: approve the copy and credentials, supply terms and privacy text, check the preview. To undo a release, promote the previous deployment in Vercel.
