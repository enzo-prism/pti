import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { Section, SectionTitle, SectionSubtitle } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

/**
 * Books Dr. Njo contributed chapters to (not his own titles). Copy mirrors
 * the live michaelnjodds.com /books card so both sites say the same thing.
 * Only add a book here once its cover, title, and chapter list are sourced.
 */
export const CONTRIBUTED_BOOKS = [
  {
    id: "dental-exit-blueprint",
    title: "The Dental Exit Blueprint",
    subtitle: "The 13 EBITDA Levers That Drive Maximum Value",
    description:
      "A 29-author guide led by Elijah Desmond, released July 15, 2026. Dr. Njo wrote two chapters: “Know Your Exit Options” and “Plan What Comes Next.”",
    amazonUrl: "https://www.amazon.com/dp/B0H8WL3F6H",
    cover: {
      src: "/lovable-uploads/drnjo-2026/dental-exit-blueprint-cover.webp",
      width: 1289,
      height: 881,
      alt: "Cover of The Dental Exit Blueprint: The 13 EBITDA Levers That Drive Maximum Value",
    },
  },
] as const;

export function ContributedBooks() {
  return (
    <Section id="contributed-books">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80 sm:text-sm">
          Contributing author
        </p>
        <SectionTitle className="mb-4 text-left">Books Dr. Njo has contributed to</SectionTitle>
        <SectionSubtitle className="mb-8 text-left">
          Beyond his own handbook, Dr. Njo writes chapters for books by colleagues across
          dentistry.
        </SectionSubtitle>
        <div className="grid gap-6">
          {CONTRIBUTED_BOOKS.map((book) => (
            <article
              key={book.id}
              className="grid items-center gap-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:p-6"
            >
              <div className="overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                <Image
                  src={book.cover.src}
                  alt={book.cover.alt}
                  width={book.cover.width}
                  height={book.cover.height}
                  className="h-auto w-full object-contain"
                  sizes="(min-width: 768px) 380px, 100vw"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-bold text-gray-900 md:text-2xl">{book.title}</h3>
                <p className="mt-1 text-sm font-medium text-gray-600">{book.subtitle}</p>
                <p className="mt-4 text-base leading-relaxed text-gray-600">{book.description}</p>
                <div className="mt-6">
                  <Button asChild>
                    <a href={book.amazonUrl} aria-label={`View on Amazon: ${book.title}`} target="_blank" rel="noopener noreferrer">
                      View on Amazon
                      <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 space-y-3">
          <h3 className="text-xl font-semibold">An endorsement for Dr. Len Tau</h3>
          <blockquote className="max-w-3xl border-l-2 border-current pl-4">
            “Dr. Len Tau provides a practical roadmap for turning satisfied patients into raving
            advocates, creating sustainable growth and a stronger, more valuable practice.”
            <footer className="mt-2 text-sm">Michael A. Njo, DDS</footer>
          </blockquote>
        </div>
        <div className="mt-8 space-y-3">
          <h3 className="text-xl font-semibold">Selected writing by Dr. Njo</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li><Link className="underline underline-offset-4" href="/blog/creating-culture-todays-dental-offices">Creating Culture in Today’s Dental Offices</Link> — written for <i>The Mouthpiece</i> of the San Mateo County Dental Society.</li>
            <li><Link className="underline underline-offset-4" href="/blog/so-much-to-be-thankful-for">So Much to Be Thankful For</Link> — on giving back to the dental profession.</li>
            <li><Link className="underline underline-offset-4" href="/blog/why-every-dentist-is-an-ip-company">Why Every Dentist Is an IP Company</Link> — on passing practice knowledge to the next owner.</li>
          </ul>
          <h3 className="pt-4 text-xl font-semibold">Reviews, features and interviews</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li><Link href="/blog/dr-howard-farran-reviews-second-edition" className="underline underline-offset-4">Dr. Howard Farran’s Dentaltown review</Link> — Dr. Njo shares what the review meant to him.</li>
            <li><Link href="/blog/dental-lifestyles-magazine-beyond-brokerage" className="underline underline-offset-4">Beyond Brokerage</Link> — Dr. Glenn Vo’s profile of Dr. Njo in <i>Dental Lifestyles</i>.</li>
            <li><a href="https://www.youtube.com/watch?v=35AYmBafq7A" className="underline underline-offset-4">Could your dental practice run without you?</a> — watch Dr. Njo’s full <i>Inside the Business</i> interview with Nancy Coy.</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
