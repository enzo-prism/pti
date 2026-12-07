import { cn } from "@/lib/utils";

/**
 * Amazon rank for the Second Edition (B0HRL1C1LZ) is time-varying. Re-checked
 * Dec 7, 2026 ~8:57 AM PST: #7 in Dentistry (Kindle Store), not #1. It reached
 * #1 Best Seller in Dentistry shortly after launch (verified Nov 18, 2026), so
 * the badge and body copy stay in the past tense. Keep it short: it must never
 * wrap inside the narrow cover column (see bestSellerBadge.test.ts).
 */
export const BEST_SELLER_BADGE_LABEL = "Reached #1 in Dentistry";

/**
 * Gold pill that sits in normal flow directly ABOVE Second Edition cover art,
 * never on top of it: the art's title band is only ~5% of the cover height, so
 * any overlay covers it at some width. Hosts render it as the first child of
 * the element that wraps the art. Text-only (no Amazon logo) so it carries no
 * third-party marks.
 */
export function BestSellerBadge({ className }: { className?: string }) {
  return (
    <span
      data-best-seller-badge=""
      className={cn(
        "mb-2 flex w-fit max-w-full items-center gap-1 rounded-full border border-amber-300 bg-gradient-to-r from-amber-400 to-yellow-300 px-2 py-1 text-[10px] font-bold uppercase leading-none tracking-wide whitespace-nowrap text-slate-900 sm:text-[11px]",
        className,
      )}
    >
      <span aria-hidden="true">★</span>
      {BEST_SELLER_BADGE_LABEL}
    </span>
  );
}
