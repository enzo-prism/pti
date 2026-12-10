import { cn } from "@/lib/utils";

/**
 * Amazon rank for the Second Edition (B0HRL1C1LZ) is time-varying. Re-checked
 * Dec 7, 2026 ~8:57 AM PST: #7 in Dentistry (Kindle Store), not #1. It reached
 * #1 Best Seller in Dentistry shortly after launch (verified Nov 18, 2026), so
 * body copy stays in the past tense. The hero badge uses Amazon's award name
 * and links the Kindle listing. Cover-column copy stays short so it never wraps
 * (see bestSellerBadge.test.ts).
 */
export const BEST_SELLER_BADGE_LABEL = "Reached #1 in Dentistry";
export const BEST_SELLER_HERO_LABEL = "#1 Best Seller in Dentistry";
export const BEST_SELLER_BADGE_ARIA_LABEL =
  "Reached #1 Best Seller in Dentistry on Amazon";

type BestSellerBadgeProps = {
  className?: string;
  /** Cover sits above art; hero sits next to a title. */
  variant?: "cover" | "hero";
  /**
   * Amazon URL. Cover badges on a parent `<a>` (Resources hub) omit this so the
   * pill stays a span. Hero and standalone cover badges pass the Kindle URL.
   */
  href?: string | null;
};

/**
 * Gold pill. Cover hosts render it as the first child of the element that wraps
 * the art, never overlaid: the art's title band is only ~5% of the cover height.
 * Text-only (no Amazon logo) so it carries no third-party marks.
 */
export function BestSellerBadge({
  className,
  variant = "cover",
  href,
}: BestSellerBadgeProps) {
  const label =
    variant === "hero" ? BEST_SELLER_HERO_LABEL : BEST_SELLER_BADGE_LABEL;
  const amazonHref = href === undefined ? null : href;
  const classes = cn(
    "inline-flex max-w-full items-center gap-1 rounded-full border border-amber-300 bg-gradient-to-r from-amber-400 to-yellow-300 font-bold uppercase leading-none tracking-wide text-slate-900",
    variant === "hero"
      ? "mb-0 shrink-0 px-3 py-1.5 text-xs sm:text-sm"
      : "mb-2 w-fit whitespace-nowrap px-2 py-1 text-[10px] sm:text-[11px]",
    amazonHref && "transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    className,
  );

  const inner = (
    <>
      <span aria-hidden="true">★</span>
      {label}
    </>
  );

  if (amazonHref) {
    return (
      <a
        data-best-seller-badge=""
        data-badge-variant={variant}
        href={amazonHref}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={BEST_SELLER_BADGE_ARIA_LABEL}
      >
        {inner}
      </a>
    );
  }

  return (
    <span
      data-best-seller-badge=""
      data-badge-variant={variant}
      className={classes}
    >
      {inner}
    </span>
  );
}
