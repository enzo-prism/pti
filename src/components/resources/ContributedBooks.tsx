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
          <details className="max-w-3xl">
            <summary className="cursor-pointer font-semibold underline underline-offset-4">
              Build a Sale-Ready Practice Decades Before You Sell
            </summary>
            <div className="mt-4 space-y-4">
              <p className="text-sm">By Michael A. Njo, DDS. Prepared for Dr. Len Tau’s book project.</p>
              <p>Every practice owner should build a sale-ready practice, even when a sale is decades away. Not because you are planning to leave, but because the qualities that make a practice sellable are the same ones that make it good to own right now: documented systems, healthy margins, a team that performs without the owner in the room, and a reputation strong enough that patients keep arriving on their own. The dentist who waits until the year they want out discovers that value cannot be manufactured in twelve months. It has to be built into the practice all along.</p>
              <p>Dental school prepared me exceptionally well to care for patients and taught me almost nothing about leading a team, managing a business, understanding value, or planning a transition. I learned those the hard way, through ownership. A cervical disc injury eventually forced me out of clinical practice, and what felt like an ending turned into the work I do now. I have taught at UCSF and the University of the Pacific, Arthur A. Dugoni School of Dentistry, and I wrote The Dental Practice Transitions Handbook for the dentists nobody hands a blueprint to.</p>
              <p>At Dental Strategies I work with owners who want a more profitable practice and a better quality of life without compromising patient care. The work spans acquisitions and sales, valuation, associateships, partnerships and buy-ins, succession planning, startups and expansions, and leadership development. I also coach dentists growing their comprehensive, implant, and full-arch cases by strengthening the patient experience, sharpening case presentation, and building systems that make growth repeatable rather than lucky. Through the Practice Transitions Institute, I teach every stage of the journey, from first associateship to the day the practice changes hands.</p>
              <p>Reputation is part of what a buyer is paying for. Reviews, visibility, and a patient base that arrives without the owner’s name attached to every relationship all show up in valuation, whether or not anyone names them in the offer. Whether you are building, buying, expanding, or preparing to sell, the decisions you make today set what your practice is worth tomorrow. Start the conversation at MichaelNjoDDS.com.</p>
            </div>
          </details>
        </div>
        <div className="mt-8 space-y-3">
          <h3 className="text-xl font-semibold">Selected writing by Dr. Njo</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <Link className="underline underline-offset-4" href="/blog/mouthpiece-life-cycles-of-a-dentist">The Life Cycles of a Dentist: Are You Preparing for What Comes Next?</Link>
              {" "}— Fall 2026 issue of <i>Mouthpiece</i> from The Peninsula Dental Society.
            </li>
            <li>
              <a className="underline underline-offset-4" href="https://pub.marq.com/45c508b4-9a64-4c06-bf91-e566626a23df/document.pdf#page=28">Goals</a>
              {" "}— Dr. Njo on setting personal and professional goals in the Winter 2025 issue of <i>The Mouthpiece</i>, pages 28–29 (PDF).
            </li>
            <li><Link className="underline underline-offset-4" href="/blog/creating-culture-todays-dental-offices">Creating Culture in Today’s Dental Offices</Link> — written for <i>The Mouthpiece</i> of the San Mateo County Dental Society.</li>
            <li><Link className="underline underline-offset-4" href="/blog/so-much-to-be-thankful-for">So Much to Be Thankful For</Link> — on giving back to the dental profession.</li>
            <li><Link className="underline underline-offset-4" href="/blog/why-every-dentist-is-an-ip-company">Why Every Dentist Is an IP Company</Link> — on passing practice knowledge to the next owner.</li>
          </ul>
          <h3 className="pt-4 text-xl font-semibold">Books Dr. Njo recommends</h3>
          <ul className="list-disc space-y-3 pl-5">
            <li><a className="font-semibold underline underline-offset-4" href="https://michaelnjodds.com/resources/the-unlocked-practice">The Unlocked Practice</a> by Monica Cappelli, Anthony Jurjevic and Duane Tinker. Protecting a practice against data breaches, embezzlement and compliance risks.
              <div className="mt-1 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://www.linkedin.com/feed/update/urn:li:activity:7516207750377517056/">LinkedIn</a><a className="inline-flex min-h-11 items-center underline" href="https://www.facebook.com/permalink.php?story_fbid=pfbid0Rqi7hKmqK4eBsLcwTKhYhXCcrwEwYz4TcpcDDfVb2pZ9Q6uZhCnixTQMSrdq9oz6l&id=61585387898445">Facebook</a><a className="inline-flex min-h-11 items-center underline" href="https://www.instagram.com/p/DefELXpkuJz/">Instagram</a></div>
            </li>
            <li><a className="font-semibold underline underline-offset-4" href="https://michaelnjodds.com/blog/irreplaceable-leah-roling">IrReplaceable</a> by Leah Roling. Building an accountable team so every decision does not fall to the owner.
              <div className="mt-1 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://www.linkedin.com/feed/update/urn:li:activity:7518778893554667520/">LinkedIn</a><a className="inline-flex min-h-11 items-center underline" href="https://www.facebook.com/permalink.php?story_fbid=pfbid0enXd3RwJ1dNfKoHjmRSofc6TpNFB8ewjgDWqrbrku4mwTVRyZtD8BVnWsAShKr2hl&id=61585387898445">Facebook</a><a className="inline-flex min-h-11 items-center underline" href="https://www.instagram.com/p/DexVbUTkkZo/">Instagram</a></div>
            </li>
          </ul>
          <h3 className="pt-4 text-xl font-semibold">Book coverage and features</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li><Link href="/blog/handbook-70-percent-of-collections" className="underline underline-offset-4">Why Dr. Njo challenges the 70% of collections rule</Link> — coverage of the second edition and the November 23 press release.</li>
            <li><Link href="/blog/dr-howard-farran-reviews-second-edition" className="underline underline-offset-4">Howard Farran Dentaltown Review</Link>
              <p className="mt-1">In his November 23 review, Farran asks what a buyer actually acquires when the selling dentist leaves. He considers how much patient loyalty stays with the team, which portions of a DSO offer depend on future performance, and who controls decisions after an associate buys in.</p>
              <div className="mt-1 flex flex-wrap gap-x-4"><a className="inline-flex min-h-11 items-center underline" href="https://www.facebook.com/permalink.php?story_fbid=pfbid02wcefh4hMPGNrAGZhgQwaj6WZFtevqdj2QewM8TUH7LrWXciB7gv8qL4tEzZJCkWal&id=61585387898445">Facebook</a><a className="inline-flex min-h-11 items-center underline" href="https://www.instagram.com/p/DgxYtv0pbXc/">Instagram</a><a className="inline-flex min-h-11 items-center underline" href="https://www.linkedin.com/feed/update/urn:li:activity:7536801625341022209/">LinkedIn</a></div></li>
            <li><Link href="/blog/dental-lifestyles-magazine-beyond-brokerage" className="underline underline-offset-4">Beyond Brokerage</Link> — Dr. Glenn Vo’s profile of Dr. Njo in <i>Dental Lifestyles</i>.</li>
            <li><a href="https://read.amazon.com/sample/B0HRL1C1LZ" className="underline underline-offset-4">Open the second-edition Kindle sample</a> — Dr. Glenn Vo wrote the foreword to this edition.</li>
          </ul>
          <h3 className="pt-4 text-xl font-semibold">Podcast and video interviews</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li><a href="https://www.youtube.com/watch?v=Jes6h2F3yhc" className="underline underline-offset-4">Prism Podcast, episode 5</a> — Dr. Njo in conversation with Enzo Sison.</li>
            <li><Link href="/resources/navigating-dental-insurance-podcast" className="underline underline-offset-4">The Right Way to Go Out of Network</Link> — with Ben Tuinei and BoomCloud’s Jordon Comstock.</li>
            <li><a href="https://michaelnjodds.com/dr-michael-njo-interview" className="underline underline-offset-4">Dr. Farokh Jiveh interviews Dr. Njo</a> — on moving from clinical dentistry into consulting.</li>
            <li><a href="https://www.youtube.com/watch?v=35AYmBafq7A" className="underline underline-offset-4">Could your dental practice run without you?</a> — watch Dr. Njo’s full <i>Inside the Business</i> interview with Nancy Coy.</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
