import { CANONICAL_SITE_URL } from "@/lib/siteMetadata";
import { isDevPreviewSite } from "@/lib/siteEnv";

/**
 * Fixed corner pill so the preview host never shifts page layout. It sits
 * above `--cookie-banner-space` when the cookie banner is open, and below
 * skip-to-content (z-90) / the sticky header (z-80).
 */
export function PreviewSiteBanner() {
  if (!isDevPreviewSite()) return null;

  return (
    <a
      href={CANONICAL_SITE_URL}
      className="fixed bottom-[max(0.75rem,calc(var(--cookie-banner-space,0px)+0.75rem))] left-4 z-[75] inline-flex min-h-11 max-w-[min(18rem,calc(100vw-2rem))] items-center rounded-full border border-white/20 bg-slate-900/95 px-3.5 text-xs font-semibold text-white shadow-lg backdrop-blur-sm print:hidden"
    >
      Preview site, not live
      <span className="sr-only">. Opens the live website.</span>
    </a>
  );
}
