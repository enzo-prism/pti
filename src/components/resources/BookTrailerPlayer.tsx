import Image from "next/image";
import { HANDBOOK_PERSONAL_VIDEO, SECOND_EDITION_TRAILER } from "@/data/bookTrailer";
import { BestSellerBadge } from "@/components/resources/BestSellerBadge";
import { SECOND_EDITION_COVER } from "@/data/handbookCover";
import { SECOND_EDITION_KINDLE_URL } from "@/lib/constants";

export function BookTrailerPlayer() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm">
      <video
        className="aspect-video h-auto w-full"
        controls
        playsInline
        preload="metadata"
        poster={HANDBOOK_PERSONAL_VIDEO.posterSrc}
        title={HANDBOOK_PERSONAL_VIDEO.label}
        aria-label={HANDBOOK_PERSONAL_VIDEO.label}
      >
        <source src={HANDBOOK_PERSONAL_VIDEO.src} type="video/mp4" />
        <track
          kind="captions"
          src={HANDBOOK_PERSONAL_VIDEO.captionsPath}
          srcLang="en"
          label="English"
          default
        />
      </video>
    </div>
  );
}

/** Short music-only trailer, shown below the personal video. */
export function SecondEditionTrailer() {
  return (
    <div id="second-edition-trailer" className="mt-10 scroll-mt-28">
      <h3 className="mb-2 text-xl font-bold md:text-2xl">{SECOND_EDITION_TRAILER.heading}</h3>
      <p className="mb-4 text-base leading-relaxed text-gray-700">{SECOND_EDITION_TRAILER.caption}</p>
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-black shadow-sm">
        <video
          className="aspect-video h-auto w-full"
          controls
          playsInline
          preload="metadata"
          poster={SECOND_EDITION_TRAILER.posterSrc}
          title={SECOND_EDITION_TRAILER.label}
          aria-label={SECOND_EDITION_TRAILER.label}
        >
          <source src={SECOND_EDITION_TRAILER.src} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}

/** Cover on the left, personal video on the right (stacked cover-first on small screens). */
export function BookTrailerWithCover() {
  return (
    <div id="book-trailer" className="scroll-mt-28">
      <h2 className="mb-4 text-2xl font-bold md:text-3xl">{HANDBOOK_PERSONAL_VIDEO.heading}</h2>
      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)] md:gap-8">
        <div className="mx-auto w-full max-w-[240px] md:max-w-none">
          <BestSellerBadge href={SECOND_EDITION_KINDLE_URL} />
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <Image
              src={SECOND_EDITION_COVER.src}
              alt={SECOND_EDITION_COVER.alt}
              width={SECOND_EDITION_COVER.width}
              height={SECOND_EDITION_COVER.height}
              className="h-auto w-full object-contain"
              sizes="(min-width: 768px) 220px, 240px"
              priority
            />
          </div>
        </div>
        <BookTrailerPlayer />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-gray-600">{HANDBOOK_PERSONAL_VIDEO.caption}</p>
      <SecondEditionTrailer />
    </div>
  );
}
