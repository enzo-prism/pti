/** Dr. Njo's personal intro to the Second Edition (self-hosted 720p). */
export const HANDBOOK_TRAILER = {
  src: "/videos/njo-handbook-second-edition.mp4",
  posterPath: "/videos/njo-handbook-second-edition-poster.webp",
  posterJpgPath: "/videos/njo-handbook-second-edition-poster.jpg",
  posterSrc: "/videos/njo-handbook-second-edition-poster.webp?v=2",
  captionsPath: "/videos/njo-handbook-second-edition.vtt",
  name: "Dental Practice Transition Handbook Second Edition",
  heading: "A personal video from Dr. Michael Njo",
  label:
    "A personal video from Dr. Michael Njo about Dental Practice Transition Handbook Second Edition",
  description:
    "Dr. Michael Njo introduces the second edition of Dental Practice Transition Handbook, talks about carrying on Hy Smith's work, the Amazon #1 ranking, Dr. Glenn Vo's foreword, and the myth that a practice is worth 70% of collections.",
  caption:
    "Dr. Njo introduces the Second Edition, talks about carrying on Hy Smith's work, the Amazon #1 ranking, Dr. Glenn Vo's foreword, and the myth that a practice is worth 70% of collections.",
  uploadDate: "2026-12-03",
  durationIso: "PT2M6S",
  byteLength: 12_316_462,
  sha256: "e88134057414da8a2c28769da4cb8a7472fd013fc98ed1d4a306d6e773f35c69",
} as const;

/**
 * The original 31-second book trailer (Nov 20, 2026), kept as a second,
 * smaller player under Dr. Njo's personal video. Poster is the Second Edition
 * front cover on navy, per Dr. Njo's Dec 3 request to replace the
 * "right time to buy" frame with the book cover. MP4 is byte-identical to
 * the supplied file; do not re-encode.
 */
export const HANDBOOK_SHORT_TRAILER = {
  src: "/videos/dental-practice-transitions-handbook-trailer.mp4",
  posterSrc: "/videos/dental-practice-transitions-handbook-trailer-cover-poster.webp",
  heading: "Watch the book trailer",
  label: "Dental Practice Transitions Handbook book trailer",
  durationIso: "PT31S",
  byteLength: 6_834_939,
  sha256: "c9614074bb13d66d13666c26a8100600ab7e82c7acabaa3ced026d0a04fec42e",
} as const;
