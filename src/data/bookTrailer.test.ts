import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Books from "@/views/Books";
import SecondBook from "@/views/SecondBook";
import { leaders } from "@/views/About";
import { buildPageJsonLd } from "@/lib/seo";
import {
  handbookTrailerVideo,
  SECOND_EDITION_BOOK_ID,
} from "@/lib/handbookSchema";
import { BOOKS_PATH, SECOND_BOOK_PATH } from "@/lib/constants";
import { HANDBOOK_SHORT_TRAILER, HANDBOOK_TRAILER } from "./bookTrailer";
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

describe("handbook second-edition personal video", () => {
  it("ships the 720p mp4, WebP poster, JPG fallback, and English captions", async () => {
    const videoFile = publicPath(HANDBOOK_TRAILER.src);
    const posterFile = publicPath(HANDBOOK_TRAILER.posterPath);
    const posterJpgFile = publicPath(HANDBOOK_TRAILER.posterJpgPath);
    const captionsFile = publicPath(HANDBOOK_TRAILER.captionsPath);

    expect(existsSync(videoFile)).toBe(true);
    expect(statSync(videoFile).size).toBe(HANDBOOK_TRAILER.byteLength);
    expect(createHash("sha256").update(readFileSync(videoFile)).digest("hex")).toBe(
      HANDBOOK_TRAILER.sha256,
    );

    expect(existsSync(posterFile)).toBe(true);
    expect(statSync(posterFile).size).toBe(80_262);
    const poster = await sharp(posterFile).metadata();
    expect(poster.format).toBe("webp");
    expect(poster.width).toBe(1920);
    expect(poster.height).toBe(1080);

    expect(existsSync(posterJpgFile)).toBe(true);
    expect(statSync(posterJpgFile).size).toBe(260_681);
    const posterJpg = await sharp(posterJpgFile).metadata();
    expect(posterJpg.format).toBe("jpeg");
    expect(posterJpg.width).toBe(1920);
    expect(posterJpg.height).toBe(1080);

    expect(existsSync(captionsFile)).toBe(true);
    expect(readFileSync(captionsFile, "utf8")).toMatch(/^WEBVTT/m);
    expect(readFileSync(captionsFile, "utf8")).toContain("Hy Smith");

    expect(
      existsSync(
        publicPath(
          "/videos/dental-practice-transitions-handbook-trailer-poster.webp",
        ),
      ),
    ).toBe(false);
  });

  it("keeps the byte-identical 31s trailer as a secondary player with the cover poster", async () => {
    const trailerFile = publicPath(HANDBOOK_SHORT_TRAILER.src);
    expect(statSync(trailerFile).size).toBe(HANDBOOK_SHORT_TRAILER.byteLength);
    expect(createHash("sha256").update(readFileSync(trailerFile)).digest("hex")).toBe(
      HANDBOOK_SHORT_TRAILER.sha256,
    );
    const poster = await sharp(publicPath(HANDBOOK_SHORT_TRAILER.posterSrc)).metadata();
    expect(poster.format).toBe("webp");
    expect([poster.width, poster.height]).toEqual([1920, 1080]);

    for (const view of [SecondBook, Books]) {
      const html = renderToStaticMarkup(createElement(view));
      const videos = html.match(/<video\b[^>]*>[\s\S]*?<\/video>/g) ?? [];
      expect(videos).toHaveLength(2);
      const trailer = videos[1];
      expect(trailer).toContain(`src="${HANDBOOK_SHORT_TRAILER.src}"`);
      expect(trailer).toContain(`poster="${HANDBOOK_SHORT_TRAILER.posterSrc}"`);
      expect(trailer).toContain(`aria-label="${HANDBOOK_SHORT_TRAILER.label}"`);
      expect(trailer).toContain('preload="metadata"');
      expect(trailer).not.toContain("autoplay");
      expect(html).toContain(HANDBOOK_SHORT_TRAILER.heading);
    }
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

      expect(video).toContain(`src="${HANDBOOK_TRAILER.src}"`);
      expect(video).toContain('type="video/mp4"');
      expect(video).toContain(`poster="${HANDBOOK_TRAILER.posterSrc}"`);
      expect(video).toContain(`src="${HANDBOOK_TRAILER.captionsPath}"`);
      expect(video).toContain('kind="captions"');
      expect(video).toMatch(/srclang="en"/i);
      expect(video).toContain('label="English"');
      expect(video).toMatch(/\sdefault(?:=""|\s|>)/);
      expect(video).toContain(`aria-label="${HANDBOOK_TRAILER.label}"`);
      expect(video).toContain(`title="${HANDBOOK_TRAILER.label}"`);
      expect(video).toContain("controls");
      expect(video).toContain('preload="metadata"');
      expect(video).toMatch(/playsinline/i);
      expect(video).toContain("aspect-video");
      expect(video).not.toContain("autoplay");
      expect(video).not.toContain("loom.com");

      expect(html).toContain('id="book-trailer"');
      expect(html).toContain("scroll-mt-28");
      expect(html).toContain(HANDBOOK_TRAILER.heading);
      expect(html).toContain("Hy Smith");
      expect(html).toContain("Amazon #1 ranking");
      expect(html).toContain("Glenn Vo");
      expect(html).toContain("70% of collections");
      expect(html.indexOf(HANDBOOK_TRAILER.src)).toBeLessThan(
        html.indexOf(HANDBOOK_SHORT_TRAILER.src),
      );
      expect(html).toContain('data-best-seller-badge=""');
      expect(html).toContain(BEST_SELLER_BADGE_LABEL);

      expect(html).toContain("handbook-second-edition-front-cover.webp");
      expect(html).toContain(`alt="${SECOND_EDITION_COVER.alt}"`);
      expect(html).toContain(
        "md:grid-cols-[minmax(0,0.28fr)_minmax(0,0.72fr)]",
      );
      expect(html.indexOf("handbook-second-edition-front-cover.webp")).toBeLessThan(
        html.indexOf(HANDBOOK_TRAILER.src),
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

  it("does not put the handbook video on About", () => {
    expect(JSON.stringify(leaders)).not.toContain(HANDBOOK_TRAILER.src);
    expect(JSON.stringify(leaders)).not.toContain("njo-handbook-second-edition");
  });

  it("emits VideoObject JSON-LD for the personal Second Edition video", () => {
    const video = handbookTrailerVideo();
    expect(video).toMatchObject({
      "@type": "VideoObject",
      "@id":
        "https://practicetransitionsinstitute.com/resources/second-book#book-trailer",
      name: "Dental Practice Transition Handbook Second Edition",
      description: HANDBOOK_TRAILER.description,
      uploadDate: "2026-12-03",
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
        structuredData: [handbookTrailerVideo()],
      })["@graph"] as Array<Record<string, unknown>>;
      const node = graph.find((candidate) => candidate["@type"] === "VideoObject");
      expect(node).toMatchObject({
        name: HANDBOOK_TRAILER.name,
        uploadDate: "2026-12-03",
        duration: "PT2M6S",
        contentUrl:
          "https://practicetransitionsinstitute.com/videos/njo-handbook-second-edition.mp4",
        thumbnailUrl:
          "https://practicetransitionsinstitute.com/videos/njo-handbook-second-edition-poster.webp?v=2",
      });
    }
  });
});
