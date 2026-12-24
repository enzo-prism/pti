
import { cn } from "@/lib/utils";
import { Quote } from "lucide-react";
import { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  company?: string;
  reviewHref?: string;
  className?: string;
  imageUrl?: string;
  style?: CSSProperties;
}

export function TestimonialCard({
  quote,
  author,
  role,
  company,
  reviewHref,
  className,
  imageUrl,
  style,
}: TestimonialCardProps) {
  return (
    <div className={cn(
      "bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full",
      className
    )}
    style={style}>
      <Quote className="text-primary mb-3 h-6 w-6 opacity-60" />
      <blockquote className="mb-4 flex-grow">
        <p className={cn(
          "text-gray-700 italic text-sm md:text-base",
          reviewHref && "line-clamp-6"
        )}>{quote}</p>
      </blockquote>
      <div className="flex items-center">
        {imageUrl && (
          <div className="mr-3">
            <Image
              src={imageUrl}
              alt={author}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
          </div>
        )}
        <div>
          <p className="font-medium text-gray-900 text-sm md:text-base">{author}</p>
          {(role || company) && (
            <p className="text-xs text-gray-700 md:text-sm">
              {role}{role && company && ", "}{company}
            </p>
          )}
        </div>
      </div>
      {reviewHref && (
        <div className="mt-4 pt-1 border-t border-gray-100">
          <Link
            href={reviewHref}
            className="inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
          >
            Read full review
          </Link>
        </div>
      )}
    </div>
  );
}
