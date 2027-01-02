import "server-only";
/** A preview shows the forms with a notice, even while they have no destination. It never does so on the production deployment. */
export const previewOn = process.env.VERCEL_ENV !== "production" && (process.env.PREVIEW === "1" || process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development");
export const formsOpen = () => !!process.env.SUBMISSIONS_WEBHOOK_URL?.startsWith("https://");
