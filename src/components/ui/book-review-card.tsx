import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { AmazonReview } from "@/data/amazonReviews";
import { cn } from "@/lib/utils";
import { CSSProperties } from "react";

interface BookReviewCardProps {
  review: AmazonReview;
  className?: string;
  style?: CSSProperties;
}

export function BookReviewCard({ review, className, style }: BookReviewCardProps) {
  return (
    <div className={cn(
      "bg-white p-6 rounded-lg border border-gray-200 shadow-sm",
      className
    )}
    style={style}>
      {/* Header with rating and verification */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <StarRating rating={review.rating} showRatingNumber={false} />
          <h3 className="mt-2 mb-1 text-base font-semibold text-gray-900 md:text-lg">
            {review.reviewTitle}
          </h3>
        </div>
        {review.isVerifiedPurchase && (
          <Badge variant="secondary" className="shrink-0 text-xs">
            Verified Purchase
          </Badge>
        )}
      </div>

      {/* Review text */}
      <blockquote className="text-gray-700 mb-4 text-sm leading-relaxed">
        &ldquo;{review.reviewText}&rdquo;
      </blockquote>

      {/* Reviewer info */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="font-medium">{review.reviewerName}</span>
      </div>

      {/* Amazon branding */}
      <div className="mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Amazon Review</span>
          <div className="flex-1 border-t border-gray-100"></div>
        </div>
      </div>
    </div>
  );
}
