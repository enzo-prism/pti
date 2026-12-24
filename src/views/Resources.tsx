import { BestSellerBadge } from "@/components/resources/BestSellerBadge";
import { SecondEditionPublishedEyebrow } from "@/components/resources/SecondEditionFormats";
import { TransitionStories } from "@/components/TransitionStories";
import Link from "next/link";
import Image from "next/image";
import {
  Section,
  SectionTitle,
  SectionSubtitle,
} from "@/components/ui/section";
import { Cta } from "@/components/ui/cta";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Building2,
  Calculator,
  ClipboardCheck,
  Headphones,
  Newspaper,
  BookOpen,
} from "lucide-react";
import {
  HANDBOOK_PATH,
  PODCAST_INTERVIEW_PATH,
  SECOND_BOOK_PATH,
} from "@/lib/constants";

const resources = [
  {
    icon: <BookOpen className="h-6 w-6 text-amber-700" />,
    title: "Dental Practice Transitions Handbook",
    description:
      "Dr. Michael Njo's practical guide to buying, selling, and transitioning a dental practice in a changing market.",
    href: HANDBOOK_PATH,
    cta: "View the handbook",
  },
  {
    icon: <BookOpen className="h-6 w-6 text-slate-600" />,
    title: "Handbook, Second Edition",
    description:
      "Paperback and Kindle: the expanded handbook, with a foreword by Dr. Glenn Vo, new advisor material, and new appendices.",
    href: SECOND_BOOK_PATH,
    cta: "About the second edition",
  },
  {
    icon: <Headphones className="h-6 w-6 text-sky-700" />,
    title: "The Right Way to Go Out of Network",
    description:
      "Dr. Njo as a guest on The Navigating Dental Insurance Podcast with Ben Tuinei and Jordon Comstock.",
    href: PODCAST_INTERVIEW_PATH,
    cta: "Listen to the interview",
  },
  {
    icon: <Calculator className="h-6 w-6 text-blue-600" />,
    title: "How Much Is My Dental Practice Worth?",
    description:
      "A plain-English guide to what drives dental practice value — plus a free calculator that gives you an instant estimated range.",
    href: "/resources/how-much-is-my-dental-practice-worth",
    cta: "Estimate your value",
  },
  {
    icon: <ClipboardCheck className="h-6 w-6 text-emerald-600" />,
    title: "Practice Sale Readiness Checklist",
    description:
      "The records, operations, and timing questions to work through before you take your practice to market. Free, printable download.",
    href: "/resources/practice-sale-readiness-checklist",
    cta: "Get the checklist",
  },
  {
    icon: <Building2 className="h-6 w-6 text-purple-600" />,
    title: "Selling to a DSO vs. a Private Buyer",
    description:
      "How to read a DSO offer, what's really behind the headline number, and how to decide which path fits your goals.",
    href: "/services/selling-to-a-dso",
    cta: "Compare your options",
  },
  {
    icon: <Newspaper className="h-6 w-6 text-orange-600" />,
    title: "Transition Insights & Articles",
    description:
      "In-depth articles on valuations, financing, due diligence, letters of intent, partnerships, and every stage of a dental transition.",
    href: "/blog",
    cta: "Read the blog",
  },
];

const Resources = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-10 pb-12 md:pt-16 md:pb-16 bg-gradient-to-b from-accent to-white">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 animate-fade-in leading-tight">
              Dental Practice Transition Resources
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in animate-delay-100 leading-relaxed">
              Free tools, guides, and checklists to help you plan a valuation, a
              sale, a buy-in, or a DSO decision with clarity and confidence.
            </p>
            <div className="flex justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Talk to a Transition Advisor</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Second edition pictorial */}
      <Section className="pb-0">
        <Link
          href={SECOND_BOOK_PATH}
          className="group mx-auto grid max-w-5xl items-center gap-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:p-8"
        >
          <div>
            <BestSellerBadge />
            <Image
              src="/lovable-uploads/drnjo-2026/handbook-second-edition-cover.webp"
              alt="Second edition announcement graphic for Dental Practice Transitions Handbook by Michael A. Njo, DDS, with a foreword by Dr. Glenn Vo"
              width={1120}
              height={1400}
              className="h-auto w-full rounded-xl object-contain"
              sizes="(min-width: 768px) 360px, 100vw"
            />
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80">
              <SecondEditionPublishedEyebrow />
            </p>
            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
              Dental Practice Transitions Handbook, Second Edition
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              The expanded second edition of Dr. Michael Njo&apos;s handbook is
              now in paperback and Kindle and reached #1 Best Seller in
              Dentistry on Amazon.
              It adds a new foreword by Dr. Glenn Vo, new advisor material, and
              new appendices.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 font-semibold text-primary">
              About the second edition
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </Section>

      {/* Resource Cards */}
      <Section>
        <SectionTitle centered>Tools &amp; Guides</SectionTitle>
        <SectionSubtitle centered>
          Everything below is free to use — start wherever you are in your journey
        </SectionSubtitle>

        <div className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-6">
          {resources.map((resource) => (
            <Link
              key={resource.href}
              href={resource.href}
              target={resource.href.startsWith("http") ? "_blank" : undefined}
              rel={resource.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group w-full bg-white p-6 rounded-lg shadow-sm border border-gray-100 md:w-[calc(50%-0.75rem)] hover:border-primary/40 hover:shadow-md transition-all flex flex-col"
            >
              <div className="bg-accent rounded-full w-12 h-12 flex items-center justify-center mb-4">
                {resource.icon}
              </div>
              <h2 className="text-xl font-semibold mb-3">{resource.title}</h2>
              <p className="text-gray-600 leading-relaxed flex-1">
                {resource.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-primary font-semibold">
                {resource.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <TransitionStories />

      {/* CTA Section */}
      <Section background="light">
        <Cta
          title="Not Sure Where to Start?"
          description="Tell us about your practice and your timeline. A confidential conversation is the fastest way to a clear plan — with no obligation."
          buttonText="Schedule a Free Consultation"
          buttonUrl="/contact"
        />
      </Section>
    </>
  );
};

export default Resources;
