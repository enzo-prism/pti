// @vitest-environment jsdom
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import About from "@/views/About";
import Books from "@/views/Books";
import Resources from "@/views/Resources";
import Handbook from "@/views/Handbook";
import SecondBook from "@/views/SecondBook";
import BooksPage from "@/app/(site)/books/page";
import AboutPage from "@/app/(site)/about/page";
import HandbookPage from "@/app/(site)/resources/dental-practice-transitions-handbook/page";
import SecondBookPage from "@/app/(site)/resources/second-book/page";
import { FIRST_EDITION_COVER } from "@/data/handbookCover";
import { BEST_SELLER_BADGE_LABEL } from "@/components/resources/BestSellerBadge";

const dom = (view: Parameters<typeof createElement>[0]) =>
  new DOMParser().parseFromString(renderToStaticMarkup(createElement(view)), "text/html");

/** Decoded asset path of an <img>, whether Next rewrote it to /_next/image or not. */
const imgPath = (img: Element) => {
  const src = img.getAttribute("src") ?? "";
  const url = new URL(src, "https://example.test");
  return decodeURIComponent(url.searchParams.get("url") ?? url.pathname);
};

const badgeHosts = (doc: Document) =>
  [...doc.querySelectorAll("[data-best-seller-badge]")].map((badge) => badge.parentElement as HTMLElement);

describe("#1 Best Seller badge placement", () => {
  it("is past tense, short, and cannot wrap", () => {
    expect(BEST_SELLER_BADGE_LABEL).toMatch(/^Reached #1/);
    expect(BEST_SELLER_BADGE_LABEL.length).toBeLessThanOrEqual(26);
    const badge = dom(Books).querySelector("[data-best-seller-badge]");
    expect(badge?.className).toContain("whitespace-nowrap");
  });

  it.each([
    ["/books", Books, 2],
    ["/resources/second-book", SecondBook, 2],
    ["/resources", Resources, 1],
    ["/about", About, 1],
    ["/resources/dental-practice-transitions-handbook", Handbook, 0],
  ] as const)("%s: every badge sits on Second Edition art and nowhere else", (_path, view, expected) => {
    const doc = dom(view);
    const hosts = badgeHosts(doc);
    expect(hosts).toHaveLength(expected);
    // The pill is in flow directly above the art, never an overlay on it.
    for (const badge of doc.querySelectorAll("[data-best-seller-badge]")) {
      expect(badge.className).not.toMatch(/\babsolute\b/);
      const sibling = badge.nextElementSibling;
      expect(sibling?.tagName === "IMG" || sibling?.querySelector("img") != null, "badge is followed by the art").toBe(true);
    }
    for (const host of hosts) {
      const images = [...host.querySelectorAll("img")].map(imgPath);
      expect(images.length).toBeGreaterThan(0);
      for (const image of images) expect(image).toMatch(/handbook-second-edition-/);
    }
    // No First Edition artwork is ever a sibling of a badge, and no badge text sits outside a host.
    for (const img of doc.querySelectorAll("img")) {
      if (imgPath(img) !== FIRST_EDITION_COVER.src) continue;
      expect(img.parentElement?.querySelector("[data-best-seller-badge]")).toBeNull();
    }
    expect(doc.body.textContent?.split(BEST_SELLER_BADGE_LABEL).length).toBe(expected + 1);
  });

  it("only the five audited components render the badge or emit handbook video schema", () => {
    const walk = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
        entry.isDirectory() ? walk(join(dir, entry.name)) : /\.(ts|tsx)$/.test(entry.name) && !entry.name.includes(".test.") ? [join(dir, entry.name)] : [],
      );
    const files = walk(join(process.cwd(), "src")).map((file) => [relative(process.cwd(), file), readFileSync(file, "utf8")] as const);
    const using = (needle: string) => files.filter(([, text]) => text.includes(needle)).map(([file]) => file).sort();
    expect(using("<BestSellerBadge")).toEqual([
      "src/components/resources/BookTrailerPlayer.tsx",
      "src/components/ui/recommendation-card.tsx",
      "src/views/Books.tsx",
      "src/views/Resources.tsx",
      "src/views/SecondBook.tsx",
    ]);
    expect(using("handbookPersonalVideo(")).toEqual([
      "src/app/(site)/books/page.tsx",
      "src/app/(site)/resources/second-book/page.tsx",
      "src/lib/handbookSchema.ts",
    ]);
    expect(using("VideoObject")).toEqual(["src/lib/handbookSchema.ts"]);
  });

  it("First Edition card on /about has no badge", () => {
    const doc = dom(About);
    const firstEdition = [...doc.querySelectorAll("img")].find((img) => imgPath(img) === FIRST_EDITION_COVER.src);
    expect(firstEdition, "first-edition cover renders on /about").toBeDefined();
    expect(firstEdition?.closest("[data-best-seller-badge]")).toBeNull();
    expect(firstEdition?.parentElement?.querySelector("[data-best-seller-badge]")).toBeNull();
  });
});

describe("handbook VideoObject structured data", () => {
  const videoObjects = (node: unknown): Array<Record<string, unknown>> => {
    if (Array.isArray(node)) return node.flatMap(videoObjects);
    if (!node || typeof node !== "object") return [];
    const record = node as Record<string, unknown>;
    const own = [record["@type"]].flat().includes("VideoObject") ? [record] : [];
    return [...own, ...Object.values(record).flatMap(videoObjects)];
  };

  it.each([
    ["/books", BooksPage],
    ["/resources/second-book", SecondBookPage],
  ] as const)("%s emits exactly one VideoObject: the personal video", (_path, page) => {
    const doc = dom(page);
    const scripts = [...doc.querySelectorAll('script[type="application/ld+json"]')];
    expect(scripts.length).toBeGreaterThan(0);
    const videos = scripts.flatMap((script) => videoObjects(JSON.parse(script.textContent ?? "null")));
    expect(videos).toHaveLength(1);
    expect(String(videos[0].contentUrl)).toMatch(/njo-handbook-second-edition\.mp4$/);
  });
});

describe("pages that must not emit a VideoObject", () => {
  it.each([
    ["/about", AboutPage],
    ["/resources/dental-practice-transitions-handbook", HandbookPage],
  ] as const)("%s", (_path, page) => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(createElement(page)), "text/html");
    const json = [...doc.querySelectorAll('script[type="application/ld+json"]')].map((script) => script.textContent ?? "").join("\n");
    expect(json).not.toContain("VideoObject");
  });
});
