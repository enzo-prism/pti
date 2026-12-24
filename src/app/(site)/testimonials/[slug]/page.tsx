import { TonyChoiStory } from "@/components/TonyChoiStory";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Star } from "lucide-react";
import { StructuredData } from "@/components/StructuredData";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import {
  getAdjacentReviewsBySlug,
  getAllReviewSlugs,
  getReviewBySlug,
  REVIEW_DETAIL_PAGES_INDEXED,
} from "@/data/reviews";
import {
  REVIEW_CATEGORY_LABELS,
  REVIEW_SOURCE_LABELS,
} from "@/data/reviewLabels";
import { buildPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { HOME_CRUMB } from "@/lib/breadcrumbs";

type Params = {
  slug: string;
};


const toDescription = (value: string): string => {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= 160) return normalized;
  return `${normalized.slice(0, 157)}...`;
};

export const dynamicParams = false;

export const generateStaticParams = (): Params[] =>
  getAllReviewSlugs().map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const review = getReviewBySlug(slug);
  if (!review) {
    return buildPageMetadata({
      title: "Review Not Found",
      description: "The requested review page could not be found.",
      path: "/testimonials",
      noindex: true,
    });
  }

  return buildPageMetadata({
    title: review.storyTitle ?? `${review.displayAuthorName} Review`,
    description: toDescription(review.quote),
    path: `/testimonials/${review.slug}`,
    noindex: !REVIEW_DETAIL_PAGES_INDEXED,
  });
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const review = getReviewBySlug(slug);
  if (!review) notFound();
  const { rating } = review;

  const path = `/testimonials/${review.slug}`;
  const adjacent = getAdjacentReviewsBySlug(review.slug);
  const breadcrumbs = [
    HOME_CRUMB,
    { name: "Testimonials", path: "/testimonials" },
    { name: review.storyTitle ?? review.displayAuthorName },
  ];

  return (
    <>
      <StructuredData
        data={buildPageJsonLd({
          title: review.storyTitle ?? `${review.displayAuthorName} Review`,
          description: toDescription(review.quote),
          path,
          breadcrumbs,
        })}
      />

      <section className="pt-10 md:pt-16 pb-8 bg-gradient-to-b from-accent to-white">
        <div className="container">
          <div className="mx-auto max-w-5xl">
            <Breadcrumb className="mb-2">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/" className="inline-flex min-h-11 items-center">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/testimonials" className="inline-flex min-h-11 items-center">Testimonials</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{review.storyTitle ?? review.displayAuthorName}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <Link
              href="/testimonials"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to all reviews
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="max-w-5xl mx-auto space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{REVIEW_SOURCE_LABELS[review.source]}</Badge>
              <Badge variant="outline">{REVIEW_CATEGORY_LABELS[review.category]}</Badge>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {review.storyTitle ?? review.displayAuthorName}
            </h1>

            {rating !== null && (
              <div className="flex flex-wrap items-center gap-2 text-amber-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={`${review.id}-${index}`}
                    className={`h-5 w-5 ${index < rating ? "fill-current" : ""}`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">{rating}.0</span>
              </div>
            )}

            {(review.role || review.company) && (
              <p className="text-base text-gray-600">
                {review.role}
                {review.role && review.company ? " • " : ""}
                {review.company}
              </p>
            )}
          </header>

          <Card className="border border-gray-200 shadow-sm">
            <CardContent className="p-8">
              <blockquote className="text-gray-800 whitespace-pre-line leading-relaxed text-lg">
                {review.quote}
              </blockquote>
              {review.slug === "tony-choi-fast-practice-sale" && <TonyChoiStory />}
            </CardContent>
          </Card>

          {review.longForm ? (
            <Card className="border border-gray-200 shadow-sm">
              <CardContent className="p-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  {review.longForm.heading}
                </h2>
                <div className="text-gray-800 whitespace-pre-line leading-relaxed">
                  {review.longForm.body}
                </div>
                {review.longForm.documentUrl ? (
                  <p className="mt-6">
                    <a
                      href={review.longForm.documentUrl}
                      download
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {review.longForm.documentLabel ??
                        "Download the full document (PDF)"}
                    </a>
                  </p>
                ) : null}
              </CardContent>
            </Card>
          ) : null}

          <Card className="border border-gray-100 bg-gray-50">
            <CardContent className="p-5">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Reviewer:</span> {review.displayAuthorName}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Source author record: {review.sourceAuthorName}
              </p>
              {review.sourceUrl ? (
                <p className="mt-2 text-xs text-gray-500">
                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:underline"
                  >
                    View the public source
                  </a>
                </p>
              ) : review.source === "internal" ? (
                <p className="mt-2 text-xs text-gray-500">
                  This feedback was provided directly to PTI and is shown as
                  recorded in the review library.
                </p>
              ) : null}
            </CardContent>
          </Card>

          <div className="grid gap-3 sm:grid-cols-2">
            {adjacent.previous ? (
              <Link
                href={`/testimonials/${adjacent.previous.slug}`}
                className="rounded-md border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:border-primary hover:text-primary transition-colors inline-flex items-center gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                {adjacent.previous.displayAuthorName}
              </Link>
            ) : (
              <div />
            )}

            {adjacent.next ? (
              <Link
                href={`/testimonials/${adjacent.next.slug}`}
                className="rounded-md border border-gray-200 px-4 py-3 text-sm text-gray-700 hover:border-primary hover:text-primary transition-colors inline-flex items-center justify-end gap-2"
              >
                {adjacent.next.displayAuthorName}
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
