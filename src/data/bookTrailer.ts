/** Dr. Njo's personal intro to the Second Edition (self-hosted 720p). */
export const HANDBOOK_PERSONAL_VIDEO = {
  src: "/videos/njo-handbook-second-edition.mp4",
  posterPath: "/videos/njo-handbook-second-edition-poster.webp",
  posterSrc: "/videos/njo-handbook-second-edition-poster.webp?v=2",
  captionsPath: "/videos/njo-handbook-second-edition.vtt",
  name: "Dental Practice Transitions Handbook Second Edition",
  heading: "A personal video from Dr. Michael Njo",
  label:
    "A personal video from Dr. Michael Njo about Dental Practice Transitions Handbook Second Edition",
  description:
    "Dr. Michael Njo introduces the second edition of Dental Practice Transitions Handbook, talks about carrying on Hy Smith's work, the Amazon #1 ranking, Dr. Glenn Vo's foreword, and the myth that a practice is worth 70% of collections.",
  caption:
    "Dr. Njo introduces the Second Edition, talks about carrying on Hy Smith's work, the Amazon #1 ranking, Dr. Glenn Vo's foreword, and the myth that a practice is worth 70% of collections.",
  // First production release of the two-cover intro (91b79ca), December 7 Pacific.
  uploadDate: "2026-12-08T04:33:03Z",
  durationIso: "PT2M6S",
  byteLength: 16_956_513,
  sha256: "2f99b610b4043dcb54a86a978d3e85961499af019cbf866500685ff7b4762292",
} as const;

/**
 * 31s book trailer, recut in December 2026 so the opening keeps the Second
 * Edition cover on screen beside "When is the right time to buy, sell, or
 * expand?". Music only, no speech, so it has no captions track. Secondary to
 * the personal video, which stays the only one with video structured data.
 */
export const SECOND_EDITION_TRAILER = {
  src: "/videos/second-edition-book-trailer.mp4",
  posterSrc: "/videos/second-edition-book-trailer-poster.webp",
  heading: "The Second Edition book trailer",
  label: "Dental Practice Transitions Handbook, Second Edition book trailer",
  caption:
    "When is the right time to buy, sell, or expand? A 31-second look at the Second Edition, set to music.",
  byteLength: 5_994_773,
  sha256: "5ba13d1b92d188541d16ac2a9f1d5e67faa396f484df52d6f6d293b4a9409d78",
} as const;
