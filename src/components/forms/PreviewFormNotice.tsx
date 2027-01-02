import { PREVIEW_FORM_NOTICE, isDevPreviewSite } from "@/lib/siteEnv";
import { cn } from "@/lib/utils";

export function PreviewFormNotice({ className }: { className?: string }) {
  if (!isDevPreviewSite()) return null;

  return (
    <p
      role="status"
      className={cn(
        "rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-950",
        className
      )}
    >
      {PREVIEW_FORM_NOTICE}
    </p>
  );
}
