/**
 * Distinguishes the public client-preview site from live production.
 *
 * The preview host is a separate Vercel project whose Production deployment
 * still has VERCEL_ENV=production, so Vercel env alone cannot gate it.
 * Production keeps today's behavior when NEXT_PUBLIC_SITE_ENV is unset or
 * "production".
 */
export const isDevPreviewSite = (): boolean =>
  (process.env.NEXT_PUBLIC_SITE_ENV ?? "").trim().toLowerCase() === "dev";

/**
 * True when search engines may index this deployment.
 * Preview always returns false, even if this Vercel project is "production".
 */
export const isIndexableDeployment = (): boolean => {
  if (isDevPreviewSite()) return false;

  const deploymentEnv =
    process.env.NEXT_PUBLIC_VERCEL_ENV?.trim().toLowerCase() ??
    process.env.VERCEL_ENV?.trim().toLowerCase();

  if (deploymentEnv) {
    return deploymentEnv === "production";
  }

  return process.env.NODE_ENV === "production";
};

export const PREVIEW_FORM_NOTICE = "Preview site: this form isn't sent";
