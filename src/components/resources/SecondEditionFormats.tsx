import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  SECOND_EDITION_KINDLE_URL,
  SECOND_EDITION_PAPERBACK_PUBLISHED_ISO,
  SECOND_EDITION_PAPERBACK_PUBLISHED_LABEL,
  SECOND_EDITION_PAPERBACK_URL,
  SECOND_EDITION_PUBLISHED_ISO,
  SECOND_EDITION_PUBLISHED_LABEL,
} from "@/lib/constants";

/** Format-specific Amazon publication dates; do not date both formats as Kindle. */
export function SecondEditionPublishedEyebrow() {
  return (
    <>
      Paperback{" "}
      <time dateTime={SECOND_EDITION_PAPERBACK_PUBLISHED_ISO}>
        {SECOND_EDITION_PAPERBACK_PUBLISHED_LABEL}
      </time>
      {" · "}Kindle{" "}
      <time dateTime={SECOND_EDITION_PUBLISHED_ISO}>
        {SECOND_EDITION_PUBLISHED_LABEL}
      </time>
    </>
  );
}

/** Linked “Paperback & Kindle” line for Second Edition purchase copy. */
export function SecondEditionFormatLinks({
  className,
}: {
  className?: string;
}) {
  return (
    <p className={className}>
      Available in{" "}
      <a
        href={SECOND_EDITION_PAPERBACK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary underline underline-offset-4"
      >
        Paperback
      </a>
      {" & "}
      <a
        href={SECOND_EDITION_KINDLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-primary underline underline-offset-4"
      >
        Kindle
      </a>
      .
    </p>
  );
}

export function SecondEditionPurchaseButtons({
  extra,
}: {
  extra?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button asChild size="lg">
        <a
          href={SECOND_EDITION_PAPERBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Buy paperback
          <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
        </a>
      </Button>
      <Button asChild size="lg" variant="outline">
        <a
          href={SECOND_EDITION_KINDLE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Buy Kindle
          <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
        </a>
      </Button>
      {extra}
    </div>
  );
}
