import { describe, expect, it } from "vitest";
import {
  getAllReviewSlugs,
  getFeaturedReviews,
  getReviewBySlug,
  reviews,
} from "./reviews";

describe("reviews dataset", () => {
  it.each(["roman-s", "elijah-desmond", "jason-schneller", "tim-mcneely"])(
    "keeps %s as a direct testimonial without a star rating",
    (slug) => {
      expect(getReviewBySlug(slug)).toMatchObject({ source: "internal", rating: null });
    },
  );

  it("posts Roman's December 15 letter in full, not an excerpt", () => {
    const quote = getReviewBySlug("roman-s")?.quote ?? "";
    expect(quote).toHaveLength(881);
    expect(quote).toMatch(/^Good morning Michael,\n\n/);
    expect(quote).toMatch(/Warmly,\nRoman$/);
  });

  it("has unique ids", () => {
    const ids = reviews.map((review) => review.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique slugs", () => {
    const slugs = getAllReviewSlugs();
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("resolves every slug to a review", () => {
    for (const slug of getAllReviewSlugs()) {
      expect(getReviewBySlug(slug)?.slug).toBe(slug);
    }
  });

  it("sorts the newest undated Google review first", () => {
    expect(reviews.filter((r) => r.source === "google").slice(0, 5).map((r) => r.id)).toEqual([
      "google-kevin-gremillion",
      "google-guillermo-arreguin",
      "google-gloria-clarke",
      "google-valentina-holina",
      "google-tanya-harris",
    ]);
  });

  it.each([
    ["kevin-gremillion-practice-sale", "Kevin Gremillion", 1171],
    ["guillermo-arreguin-practice-purchase", "Guillermo Arreguin", 507],
    ["gloria-clarke-practice-sale", "Gloria Clarke", 1078],
    ["eric-kaleka-practice-growth", "Eric Kaleka", 2103],
    ["mikki-zbikowski-practice-transition", "Mikki Zbikowski", 1641],
    ["tiffany-nguyenfa-practice-acquisition", "Tiffany Nguyenfa", 225],
    ["stephen-practice-sale", "Stephen", 378],
    ["aidan-flynn-dugoni-mentorship", "Aidan Flynn", 1158],
    ["andrew-lim-dugoni-mentorship", "Andrew Lim", 936],
  ] as const)("keeps the full undated Google review for %s", (slug, author, length) => {
    const review = getReviewBySlug(slug);
    expect(review).toMatchObject({ source: "google", rating: 5, sourceAuthorName: author });
    expect(review?.sourceDateISO).toBeUndefined();
    expect(review?.quote).toHaveLength(length);
  });

  it("keeps Valentina Holina's Google review quote-only with source paragraphs", () => {
    const review = reviews.find((item) => item.id === "google-valentina-holina");
    expect(review).toMatchObject({
      slug: "valentina-holina-practice-sale",
      source: "google",
      category: "seller",
      rating: 5,
      sourceAuthorName: "Valentina Holina",
      displayAuthorName: "Valentina Holina",
      role: "Practice Seller",
      sortOrder: -2,
    });
    expect(review?.sourceUrl).toBeUndefined();
    expect(review?.sourceDateISO).toBeUndefined();
    expect(review?.quote.split("\n\n")).toEqual([
      "Michael Njo is truly a miracle worker!",
      "His dedication, connections, and incredible tenacity are what set him apart. He knows how to get things done, overcome obstacles, and guide his clients across the finish line, no matter how challenging the journey becomes.",
      "Throughout the entire process of selling my dental practice, Michael demonstrated extraordinary patience, wisdom, professionalism, and knowledge. He was always there to offer guidance, reassurance, and support, practically holding my hand every step of the way.",
      "What makes Michael truly special is that he genuinely cares about his clients and never gives up on them. His experience, determination, and ability to make things happen are simply remarkable.",
      "If you are looking for someone who will go above and beyond to get you to the finish line, Michael Njo is the person you want by your side. I cannot recommend him highly enough!",
    ]);
  });

  it.each([
    ["rick-nichols-fourth-transition", "being financially prepared in advance", 266],
    ["dr-lee-boese-major-decisions", "both the business and the people involved", 2300],
    ["jon-sierk-pediatric-consulting", "deliver an exceptional patient experience.", 1191],
    ["diana-fat-dds-practice-transition", "His leadership coaching had an equally meaningful impact.", 1297],
    ["colin-du-dmd-practice-ownership-dream", "retain a highly experienced team", 1738],
    ["kevin-barry-seminar-detail", "became counsel for countless people", 360],
  ] as const)("keeps the checked Google wording on %s", (slug, passage, length) => {
    const review = getReviewBySlug(slug);
    expect(review?.source).toBe("google");
    expect(review?.quote).toContain(passage);
    expect(review?.quote).toHaveLength(length);
  });

  it("includes John Senat's full buyer testimonial near the top", () => {
    const review = getReviewBySlug("john-senat-practice-purchase");
    expect(review).toMatchObject({
      id: "internal-john-senat",
      source: "internal",
      category: "buyer",
      rating: 5,
      sourceAuthorName: "John Senat",
      displayAuthorName: "John Senat",
      role: "Practice Buyer",
    });
    expect(review?.quote).toContain(
      "I decided to bring Michael on board because, from the very beginning, he gave me a sense of confidence, reassurance, and genuine support"
    );
    expect(review?.quote).toContain(
      "Here's to a successful future and a lasting relationship built on trust, respect, and shared success!"
    );
    expect(reviews.indexOf(review!)).toBeLessThan(6);
  });

  it("features Craig Yarborough with his full UOP Dugoni letter", () => {
    const review = getReviewBySlug(
      "craig-s-yarborough-dds-mba-michael-many-thanks-for"
    );
    expect(review).toMatchObject({
      sourceAuthorName: "Craig S. Yarborough, DDS, MBA",
      displayAuthorName: "Craig S. Yarborough, DDS, MBA",
      company:
        "University of the Pacific, Arthur A. Dugoni School of Dentistry",
    });
    expect(review?.longForm?.body).toContain(
      "Membership in the DBC increased six-fold"
    );
    expect(review?.longForm?.body).toContain("Dugoni Mixers");
    expect(review?.longForm?.body).toContain("Annual Symposium");
    expect(review?.longForm?.documentUrl).toBe(
      "/documents/uop-yarborough-letter-of-recommendation-2026.pdf"
    );
    expect(reviews.indexOf(review!)).toBeLessThan(6);
  });

  it("returns featured slots in deterministic order", () => {
    const homeReviews = getFeaturedReviews("home");
    expect(homeReviews.map((review) => review.id)).toEqual([
      "google-ah-g-allen-herrera",
      "google-blaine-leeds",
      "google-tony-choi",
    ]);
  });

  it("uses distinct story titles for repeated first-name reviewers", () => {
    for (const author of ["Christina", "Lois", "Michelle"]) {
      const repeated = reviews.filter(
        (review) => review.displayAuthorName === author
      );
      expect(repeated.length).toBeGreaterThan(1);
      expect(repeated.every((review) => Boolean(review.storyTitle))).toBe(true);
      expect(new Set(repeated.map((review) => review.storyTitle)).size).toBe(
        repeated.length
      );
    }
  });
});
