import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

/** Cover for articles without a photo, so the card does not read as a missing image. */
export function ArticleCoverFallback({ gradient }: { gradient?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-primary",
        gradient,
      )}
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white">
        <BookOpen className="h-7 w-7" />
      </span>
    </div>
  );
}
