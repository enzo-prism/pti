import { BestSellerBadge } from "@/components/resources/BestSellerBadge";
import { BookTrailerWithCover } from "@/components/resources/BookTrailerPlayer";
import {
  SecondEditionFormatLinks,
  SecondEditionPublishedEyebrow,
  SecondEditionPurchaseButtons,
} from "@/components/resources/SecondEditionFormats";
import { TransitionReadingPaths } from "@/components/resources/TransitionReadingPaths";
import { ContributedBooks } from "@/components/resources/ContributedBooks";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import {
  Section,
  SectionTitle,
  SectionSubtitle,
} from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import {
  DENTAL_TRANSITIONS_HANDBOOK_URL,
  HANDBOOK_PATH,
  SECOND_BOOK_PATH,
  SECOND_EDITION_KINDLE_URL,
} from "@/lib/constants";

const Books = () => {
  return (
    <>
      <section className="bg-gradient-to-b from-accent to-white px-4 pt-10 pb-12 md:pt-16 md:pb-16">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
            Books by Dr. Michael Njo
          </p>
          <h1 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-3xl font-bold leading-tight md:text-5xl">
            <span>Dental Practice Transitions Handbook</span>
            <BestSellerBadge
              variant="hero"
              href={SECOND_EDITION_KINDLE_URL}
            />
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-700 md:text-xl">
            Dr. Michael Njo&apos;s practical guide to buying, selling, and
            transitioning a dental practice in a changing market, now in an
            expanded second edition.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto mb-10 max-w-5xl">
          <BookTrailerWithCover />
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="rounded-2xl border border-gray-200 bg-slate-50 p-4 shadow-sm sm:p-6">
            <BestSellerBadge href={SECOND_EDITION_KINDLE_URL} />
            <Image
              src="/lovable-uploads/drnjo-2026/handbook-second-edition-cover.webp"
              alt="Second edition announcement graphic for Dental Practice Transitions Handbook by Michael A. Njo, DDS, Founder of Practice Transitions Institute, with a foreword by Dr. Glenn Vo"
              width={1120}
              height={1400}
              className="h-auto w-full object-contain"
              sizes="(min-width: 1024px) 440px, 100vw"
              priority
            />
            <p className="mt-4 text-center text-sm text-gray-500">
              Strategic transitions. Stronger futures. Lasting legacies.
            </p>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              Second Edition · <SecondEditionPublishedEyebrow />
            </p>
            <SectionTitle className="mb-4 text-left">
              The Second Edition, Paperback &amp; Kindle
            </SectionTitle>
            <SectionSubtitle className="mb-6 text-left">
              A Blueprint for Buying and Selling Healthcare Practices in
              Different Economic Climates. The title and subtitle stay the
              same. The content grows.
            </SectionSubtitle>
            <p className="mb-4 text-base leading-relaxed text-gray-600">
              A substantially expanded and rewritten 6 x 9 edition of the
              handbook, with a new foreword by Dr. Glenn Vo, new advisor
              material, and new appendices of practical checklists and
              reference material for the current market. Edited by Catrise
              Austin, it reached #1 Best Seller in Dentistry on Amazon shortly
              after launch.
            </p>
            <SecondEditionFormatLinks className="mb-6 text-base leading-relaxed text-gray-600" />
            <SecondEditionPurchaseButtons
              extra={
                <Button asChild size="lg" variant="outline">
                  <Link href={SECOND_BOOK_PATH}>
                    About the Second Edition
                  </Link>
                </Button>
              }
            />
          </div>
        </div>
      </Section>

      <Section background="light">
        <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
            <Image
              src="/lovable-uploads/drnjo-2026/handbook-cover-spread.webp"
              alt="Full cover spread of Dental Practice Transitions Handbook by Michael A. Njo, DDS"
              width={1600}
              height={1201}
              className="h-auto w-full object-contain"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
              First Edition
            </p>
            <SectionTitle className="mb-4 text-left">
              A published framework for high-stakes ownership decisions
            </SectionTitle>
            <SectionSubtitle className="mb-6 text-left">
              The handbook distills Dr. Njo&apos;s approach to buying, selling,
              and transitioning healthcare practices so dentists can plan with
              more clarity.
            </SectionSubtitle>
            <p className="mb-6 text-base leading-relaxed text-gray-600">
              It is the book Dr. Njo autographs at Panel of Experts dinners
              and the resource many seminar attendees start with before a
              consultation.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg">
                <a
                  href={DENTAL_TRANSITIONS_HANDBOOK_URL}
                  aria-label="View on Amazon: Dental Practice Transitions Handbook, first edition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on Amazon
                  <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={HANDBOOK_PATH}>Read about the first edition</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section padding="compact">
        <div className="mx-auto max-w-5xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
            Press & Reviews
          </p>
          <SectionTitle className="mb-6 text-left">
            Howard Farran on Dentaltown
          </SectionTitle>
          <article className="grid items-center gap-6 rounded-2xl border border-gray-200 bg-slate-50 p-5 shadow-sm md:grid-cols-[minmax(0,0.28fr)_minmax(0,0.72fr)] md:p-6">
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/lovable-uploads/drnjo-2026/howard-farran-dentaltown-review.webp"
                />
                <img
                  src="/lovable-uploads/drnjo-2026/howard-farran-dentaltown-review.png"
                  alt="Dentaltown graphic with Dr. Howard Farran and the quote “If the selling dentist leaves on Friday, how much of the business will still be there on Monday?” beside the Dental Practice Transitions Handbook, Second Edition"
                  width={1080}
                  height={1350}
                  className="h-auto w-full object-contain"
                />
              </picture>
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-bold text-gray-900 md:text-2xl">
                Howard Farran Dentaltown Review
              </h3>
              <p className="mt-4 text-base leading-relaxed text-gray-600">
                Dr. Howard Farran reviewed the Second Edition on Dentaltown.
                Read Dr. Njo&apos;s note on why that review, and the questions
                Howard asked dentists to consider early, meant a great deal to
                him.
              </p>
              <div className="mt-6">
                <Button asChild size="lg">
                  <Link href="/blog/dr-howard-farran-reviews-second-edition">
                    Read the post
                  </Link>
                </Button>
              </div>
            </div>
          </article>
        </div>
      </Section>

      <ContributedBooks />

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle centered>About the author</SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            Michael A. Njo, DDS is a dental practice transition expert,
            author, and educator with 30+ years in clinical dentistry. As
            founder of Practice Transitions Institute, he guides dentists
            through valuations, sales, ownership transitions, and
            early-career decision making.
          </p>
          <div className="mt-6">
            <Button asChild size="lg" variant="outline">
              <Link href="/drnjo">Meet Dr. Njo</Link>
            </Button>
          </div>
        </div>
      </Section>
    <TransitionReadingPaths audience="seller" />
</>
  );
};

export default Books;
