import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Books from "@/views/Books";
import SecondBook from "@/views/SecondBook";
import { leaders } from "@/views/About";
import About from "@/views/About";
import { buildPageJsonLd } from "@/lib/seo";
import {
  handbookEditions,
  handbookPersonalVideo,
  SECOND_EDITION_BOOK_ID,
} from "@/lib/handbookSchema";
import {
  BOOKS_PATH,
  SECOND_BOOK_PATH,
  SECOND_EDITION_KINDLE_URL,
    SECOND_EDITION_PAPERBACK_ASIN,
    SECOND_EDITION_PAPERBACK_ISBN13,
    SECOND_EDITION_PAPERBACK_PUBLISHED_ISO,
    SECOND_EDITION_PAPERBACK_URL,
    SECOND_EDITION_PUBLISHED_ISO,
} from "@/lib/constants";
import { HANDBOOK_PERSONAL_VIDEO, SECOND_EDITION_TRAILER } from "./bookTrailer";
import { BEST_SELLER_BADGE_LABEL } from "@/components/resources/BestSellerBadge";
import Resources from "@/views/Resources";
import { SECOND_EDITION_COVER } from "./handbookCover";
import sharp from "sharp";

const publicPath = (src: string) =>
  join(process.cwd(), "public", src.replace(/^\//, ""));

const videoMarkup = (html: string) => {
  const match = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/);
  expect(match, "expected a native video player").not.toBeNull();
  return match![0];
};

const TRAILER_LEFTOVERS = [
  "HANDBOOK_SHORT_TRAILER",
  "book-trailer-short",
  "The right time to buy",
  "Watch the book trailer",
  "dental-practice-transitions-handbook-trailer",
];

describe("handbook second-edition personal video", () => {
  it("ships the 720p mp4, WebP poster, and English captions", async () => {
    const videoFile = publicPath(HANDBOOK_PERSONAL_VIDEO.src);
    const posterFile = publicPath(HANDBOOK_PERSONAL_VIDEO.posterPath);
    const captionsFile = publicPath(HANDBOOK_PERSONAL_VIDEO.captionsPath);

    expect(existsSync(videoFile)).toBe(true);
    expect(statSync(videoFile).size).toBe(HANDBOOK_PERSONAL_VIDEO.byteLength);
    expect(createHash("sha256").update(readFileSync(videoFile)).digest("hex")).toBe(
      HANDBOOK_PERSONAL_VIDEO.sha256,
    );

    expect(existsSync(posterFile)).toBe(true);
    expect(statSync(posterFile).size).toBe(80_262);
    const poster = await sharp(posterFile).metadata();
    expect(poster.format).toBe("webp");
    expect(poster.width).toBe(1920);
    expect(poster.height).toBe(1080);

    expect(existsSync(publicPath("/videos/njo-handbook-second-edition-poster.jpg"))).toBe(false);

    expect(existsSync(captionsFile)).toBe(true);
    expect(readFileSync(captionsFile, "utf8")).toMatch(/^WEBVTT/m);
    const captions = readFileSync(captionsFile, "utf8");
    expect(captions).toContain("Hy Smith");
    expect(captions).toContain("or selling one you've spent a lifetime of");
  });

  it("ships the recut trailer and its poster", async () => {
    const file = readFileSync(publicPath(SECOND_EDITION_TRAILER.src));
    expect(file.byteLength).toBe(SECOND_EDITION_TRAILER.byteLength);
    expect(createHash("sha256").update(file).digest("hex")).toBe(
      SECOND_EDITION_TRAILER.sha256,
    );
    expect(
      await sharp(publicPath(SECOND_EDITION_TRAILER.posterSrc)).metadata(),
    ).toMatchObject({ format: "webp", width: 1920, height: 1080 });
  });

  it("plays only the recut trailer after the personal video, never the original cut", () => {
    expect(
      existsSync(publicPath("/videos/dental-practice-transitions-handbook-trailer.mp4")),
    ).toBe(false);
    expect(
      existsSync(
        publicPath("/videos/dental-practice-transitions-handbook-trailer-poster.webp"),
      ),
    ).toBe(false);
    expect(
      existsSync(
        publicPath(
          "/videos/dental-practice-transitions-handbook-trailer-cover-poster.webp",
        ),
      ),
    ).toBe(false);

    for (const view of [SecondBook, Books, About]) {
      const html = renderToStaticMarkup(createElement(view));
      expect(html).not.toContain("book-trailer-short");
      expect(html).not.toContain("Watch the book trailer");
      expect(html).not.toContain("The right time to buy");
      expect(html).not.toContain("dental-practice-transitions-handbook-trailer");
      const videos = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/g) ?? [];
      if (view === About) {
        expect(videos).toHaveLength(0);
      } else {
        expect(videos).toHaveLength(2);
        expect(videos[0]).toContain(HANDBOOK_PERSONAL_VIDEO.src);
        expect(videos[1]).toContain(SECOND_EDITION_TRAILER.src);
      }
    }
  });

  it("leaves no original-cut trailer identifier in source, except this test file", () => {
    const walk = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
        entry.isDirectory()
          ? walk(join(dir, entry.name))
          : [join(dir, entry.name)],
      );
    const roots = [join(process.cwd(), "src"), join(process.cwd(), "public")];
    const hits: string[] = [];
    for (const root of roots) {
      for (const file of walk(root)) {
        if (file.endsWith(".mp4") || file.endsWith(".webp") || file.endsWith(".jpg")) continue;
        if (file.endsWith("bookTrailer.test.ts")) continue;
        const text = readFileSync(file, "utf8");
        for (const leftover of TRAILER_LEFTOVERS) {
          if (text.includes(leftover)) {
            hits.push(`${relative(process.cwd(), file)}: ${leftover}`);
          }
        }
      }
    }
    expect(hits).toEqual([]);
  });

  it("shows the #1 Best Seller badge on Second Edition covers, never on the first edition", () => {
    for (const view of [Books, SecondBook, Resources]) {
      const html = renderToStaticMarkup(createElement(view));
      expect(html).toContain('data-best-seller-badge=""');
      expect(html).toContain(BEST_SELLER_BADGE_LABEL);
    }
    const secondEdition = leaders.flatMap((leader) => leader.books ?? []).find((book) => book.image === SECOND_EDITION_COVER.src);
    const firstEdition = leaders.flatMap((leader) => leader.books ?? []).find((book) => book.image !== SECOND_EDITION_COVER.src);
    expect(secondEdition?.bestSeller).toBe(true);
    expect(firstEdition?.bestSeller).toBeFalsy();
  });

  it("ships a native-resolution Second Edition front cover, not an upscale", async () => {
    const coverFile = publicPath(SECOND_EDITION_COVER.src);
    expect(existsSync(coverFile)).toBe(true);

    const metadata = await sharp(coverFile).metadata();
    expect(metadata.format).toBe("webp");
    expect(metadata.width).toBe(SECOND_EDITION_COVER.width);
    expect(metadata.height).toBe(SECOND_EDITION_COVER.height);
    expect(metadata.width).toBe(488);
    expect(metadata.height).toBe(732);
    expect(metadata.width).toBeLessThanOrEqual(512);
  });

  it("renders a labeled 16:9 player with captions, native controls, and no autoplay", () => {
    for (const view of [SecondBook, Books]) {
      const html = renderToStaticMarkup(createElement(view));
      const video = videoMarkup(html);

      expect(video).toContain(`src="${HANDBOOK_PERSONAL_VIDEO.src}"`);
      expect(video).toContain('type="video/mp4"');
      expect(video).toContain(`poster="${HANDBOOK_PERSONAL_VIDEO.posterSrc}"`);
      expect(video).toContain(`src="${HANDBOOK_PERSONAL_VIDEO.captionsPath}"`);
      expect(video).toContain('kind="captions"');
      expect(video).toMatch(/srclang="en"/i);
      expect(video).toContain('label="English"');
      expect(video).toMatch(/\sdefault(?:=""|\s|>)/);
      expect(video).toContain(`aria-label="${HANDBOOK_PERSONAL_VIDEO.label}"`);
      expect(video).toContain(`title="${HANDBOOK_PERSONAL_VIDEO.label}"`);
      expect(video).toContain("controls");
      expect(video).toContain('preload="metadata"');
      expect(video).toMatch(/playsinline/i);
      expect(video).toContain("aspect-video");
      expect(video).not.toContain("autoplay");
      expect(video).not.toContain("loom.com");

      expect(html).toContain('id="book-trailer"');
      expect(html).toContain("scroll-mt-28");
      expect(html).toContain(HANDBOOK_PERSONAL_VIDEO.heading);
      expect(html).toContain("Hy Smith");
      expect(html).toContain("Amazon #1 ranking");
      expect(html).toContain("Glenn Vo");
      expect(html).toContain("70% of collections");
      expect(html).toContain('data-best-seller-badge=""');
      expect(html).toContain(BEST_SELLER_BADGE_LABEL);

      expect(html).toContain("handbook-second-edition-front-cover.webp");
      expect(html).toContain(`alt="${SECOND_EDITION_COVER.alt}"`);
      expect(html).toContain(
        "md:grid-cols-[minmax(0,0.32fr)_minmax(0,0.68fr)]",
      );
      expect(html.indexOf("handbook-second-edition-front-cover.webp")).toBeLessThan(
        html.indexOf(HANDBOOK_PERSONAL_VIDEO.src),
      );
    }
  });

  it("keeps both covers and the first-edition listing on /books", () => {
    const html = renderToStaticMarkup(createElement(Books));
    expect(html).toContain("handbook-second-edition-front-cover.webp");
    expect(html).toContain("handbook-second-edition-cover.webp");
    expect(html).toContain("handbook-cover-spread.webp");
    expect(html).toContain("First Edition");
    expect(html).toContain(
      "A published framework for high-stakes ownership decisions",
    );
  });

  it("lists Paperback & Kindle with separate Amazon ASINs and dates", () => {
    const html = renderToStaticMarkup(createElement(Books));
    expect(html).toContain("Paperback &amp; Kindle");
    expect(html).toContain(`href="${SECOND_EDITION_PAPERBACK_URL}"`);
    expect(html).toContain(`href="${SECOND_EDITION_KINDLE_URL}"`);
    expect(html).toContain("Buy paperback");
    expect(html).toContain("Buy Kindle");
    expect(html).toContain(`dateTime="${SECOND_EDITION_PAPERBACK_PUBLISHED_ISO}"`);
    expect(html).toContain(`dateTime="${SECOND_EDITION_PUBLISHED_ISO}"`);
    const paperbackTime = html.indexOf(`dateTime="${SECOND_EDITION_PAPERBACK_PUBLISHED_ISO}"`);
    const kindleTime = html.indexOf(`dateTime="${SECOND_EDITION_PUBLISHED_ISO}"`);
    expect(paperbackTime).toBeGreaterThan(-1);
    expect(kindleTime).toBeGreaterThan(paperbackTime);
  });

  it("adds a Press & Reviews card that links the Farran Dentaltown post", () => {
    const html = renderToStaticMarkup(createElement(Books));
    expect(html).toContain("Press &amp; Reviews");
    expect(html).toContain("/blog/dr-howard-farran-reviews-second-edition");
    expect(html).toContain("howard-farran-dentaltown-review.webp");
    expect(html).toContain("howard-farran-dentaltown-review.png");
    expect(html).toContain('type="image/webp"');
    expect(html.indexOf("handbook-cover-spread.webp")).toBeLessThan(
      html.indexOf("howard-farran-dentaltown-review.webp"),
    );
    expect(html.indexOf("howard-farran-dentaltown-review.webp")).toBeLessThan(
      html.indexOf("contributed-books"),
    );
  });

  it("does not put the handbook video on About", () => {
    expect(JSON.stringify(leaders)).not.toContain(HANDBOOK_PERSONAL_VIDEO.src);
    expect(JSON.stringify(leaders)).not.toContain("njo-handbook-second-edition");
  });

  it("emits VideoObject JSON-LD for the personal Second Edition video", () => {
    const video = handbookPersonalVideo();
    expect(video).toMatchObject({
      "@type": "VideoObject",
      "@id":
        "https://practicetransitionsinstitute.com/resources/second-book#book-trailer",
      name: "Dental Practice Transitions Handbook Second Edition",
      description: HANDBOOK_PERSONAL_VIDEO.description,
      uploadDate: "2026-12-08T04:33:03Z",
      duration: "PT2M6S",
      contentUrl:
        "https://practicetransitionsinstitute.com/videos/njo-handbook-second-edition.mp4",
      thumbnailUrl:
        "https://practicetransitionsinstitute.com/videos/njo-handbook-second-edition-poster.webp?v=2",
      about: { "@id": SECOND_EDITION_BOOK_ID },
    });
    expect(video.description).toContain("Hy Smith");
    expect(video.description).toContain("Amazon #1");
    expect(video.description).toContain("Glenn Vo");
    expect(video.description).toContain("70% of collections");
    expect(JSON.stringify(video)).not.toContain("2026-11-20");
    expect(JSON.stringify(video)).not.toContain(
      "dental-practice-transitions-handbook-trailer",
    );

    for (const path of [SECOND_BOOK_PATH, BOOKS_PATH]) {
      const graph = buildPageJsonLd({
        title: "Handbook",
        description: "Handbook",
        path,
        structuredData: [handbookPersonalVideo()],
      })["@graph"] as Array<Record<string, unknown>>;
      const node = graph.find((candidate) => candidate["@type"] === "VideoObject");
      expect(node).toMatchObject({
        name: HANDBOOK_PERSONAL_VIDEO.name,
        uploadDate: "2026-12-08T04:33:03Z",
        duration: "PT2M6S",
        contentUrl:
          "https://practicetransitionsinstitute.com/videos/njo-handbook-second-edition.mp4",
        thumbnailUrl:
          "https://practicetransitionsinstitute.com/videos/njo-handbook-second-edition-poster.webp?v=2",
      });
    }
  });

  it("emits Paperback and Kindle workExample nodes on the Second Edition Book", () => {
    const editions = handbookEditions();
    const second = editions.find((book) => book["@id"] === SECOND_EDITION_BOOK_ID) as {
      workExample: Array<Record<string, unknown>>;
      sameAs: string[];
      bookFormat?: string;
      datePublished?: string;
    };
    expect(second.bookFormat).toBeUndefined();
    expect(second.datePublished).toBe(SECOND_EDITION_PAPERBACK_PUBLISHED_ISO);
    expect(second.sameAs).toEqual(
      expect.arrayContaining([
        SECOND_EDITION_KINDLE_URL,
        SECOND_EDITION_PAPERBACK_URL,
      ]),
    );
    const formats = second.workExample.map((example) => example.bookFormat);
    expect(formats).toEqual([
      "https://schema.org/EBook",
      "https://schema.org/Paperback",
    ]);
    const paperback = second.workExample.find(
      (example) => example.bookFormat === "https://schema.org/Paperback",
    );
    expect(paperback).toMatchObject({
      isbn: SECOND_EDITION_PAPERBACK_ISBN13,
      url: SECOND_EDITION_PAPERBACK_URL,
      datePublished: SECOND_EDITION_PAPERBACK_PUBLISHED_ISO,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "ASIN",
        value: SECOND_EDITION_PAPERBACK_ASIN,
      },
    });
    const kindle = second.workExample.find(
      (example) => example.bookFormat === "https://schema.org/EBook",
    );
    expect(kindle).toMatchObject({ datePublished: SECOND_EDITION_PUBLISHED_ISO });
    expect(JSON.stringify(second)).not.toMatch(/"price"/i);
    expect(JSON.stringify(second)).not.toContain("Offer");
  });
});
