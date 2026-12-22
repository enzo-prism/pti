// @vitest-environment jsdom
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import About from "@/views/About";
import Books from "@/views/Books";
import Home from "@/views/Home";
import Resources from "@/views/Resources";
import Handbook from "@/views/Handbook";
import SecondBook from "@/views/SecondBook";
import BooksPage from "@/app/(site)/books/page";
import AboutPage from "@/app/(site)/about/page";
import HandbookPage from "@/app/(site)/resources/dental-practice-transitions-handbook/page";
import SecondBookPage from "@/app/(site)/resources/second-book/page";
import { FIRST_EDITION_COVER } from "@/data/handbookCover";
import {
  BEST_SELLER_BADGE_LABEL,
  BEST_SELLER_HERO_LABEL,
} from "@/components/resources/BestSellerBadge";
import { SECOND_EDITION_KINDLE_URL } from "@/lib/constants";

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
  it("is past tense on covers, short, and cannot wrap", () => {
    expect(BEST_SELLER_BADGE_LABEL).toMatch(/^Reached #1/);
    expect(BEST_SELLER_BADGE_LABEL.length).toBeLessThanOrEqual(26);
    const badge = dom(Books).querySelector('[data-badge-variant="cover"]');
    expect(badge?.className).toContain("whitespace-nowrap");
  });

  it("puts a linked #1 Best Seller badge next to the /books hero title", () => {
    const doc = dom(Books);
    const hero = doc.querySelector("h1 [data-badge-variant='hero']");
    expect(hero, "hero badge sits inside the h1").not.toBeNull();
    expect(hero?.textContent).toContain(BEST_SELLER_HERO_LABEL);
    expect(hero?.getAttribute("href")).toBe(SECOND_EDITION_KINDLE_URL);
    expect(hero?.tagName).toBe("A");
  });

  it("puts a linked #1 Best Seller badge next to the About book title", () => {
    const doc = dom(About);
    const title = [...doc.querySelectorAll("h4")].find((heading) =>
      heading.textContent?.includes("Second Edition"),
    );
    const hero = title?.querySelector("[data-badge-variant='hero']");
    expect(hero, "About second-edition title includes the hero badge").not.toBeNull();
    expect(hero?.textContent).toContain(BEST_SELLER_HERO_LABEL);
    expect(hero?.getAttribute("href")).toBe(SECOND_EDITION_KINDLE_URL);
  });

  it.each([
    ["/", Home, 2],
    ["/books", Books, 3],
    ["/resources/second-book", SecondBook, 2],
    ["/resources", Resources, 1],
    ["/about", About, 2],
    ["/resources/dental-practice-transitions-handbook", Handbook, 0],
  ] as const)("%s: cover badges sit on Second Edition art and nowhere else", (_path, view, expected) => {
    const doc = dom(view);
    const badges = [...doc.querySelectorAll("[data-best-seller-badge]")];
    expect(badges).toHaveLength(expected);
    const coverBadges = badges.filter((badge) => badge.getAttribute("data-badge-variant") !== "hero");
    expect(coverBadges.length).toBeGreaterThanOrEqual(view === Handbook ? 0 : 1);
    for (const badge of coverBadges) {
      expect(badge.className).not.toMatch(/\babsolute\b/);
      const sibling = badge.nextElementSibling;
      expect(sibling?.tagName === "IMG" || sibling?.querySelector("img") != null, "cover badge is followed by the art").toBe(true);
    }
    for (const host of badgeHosts(doc).filter((host) => host.querySelector('[data-badge-variant="cover"]'))) {
      const images = [...host.querySelectorAll("img")].map(imgPath);
      if (images.length === 0) continue;
      for (const image of images) expect(image).toMatch(/handbook-second-edition-/);
    }
    for (const img of doc.querySelectorAll("img")) {
      if (imgPath(img) !== FIRST_EDITION_COVER.src) continue;
      expect(img.parentElement?.querySelector("[data-best-seller-badge]")).toBeNull();
    }
    expect(doc.body.textContent?.split(BEST_SELLER_BADGE_LABEL).length).toBe(
      coverBadges.length + 1,
    );
  });

  it("only the six audited components render the badge or emit handbook video schema", () => {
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
      "src/views/Home.tsx",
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
