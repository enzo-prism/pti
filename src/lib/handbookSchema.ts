import { HANDBOOK_PERSONAL_VIDEO } from "@/data/bookTrailer";
import { buildAbsoluteUrl } from "@/lib/siteMetadata";
import {
  DENTAL_TRANSITIONS_HANDBOOK_URL,
  HANDBOOK_PATH,
  SECOND_BOOK_PATH,
  SECOND_EDITION_ASIN,
  SECOND_EDITION_KINDLE_URL,
  SECOND_EDITION_PAPERBACK_ASIN,
  SECOND_EDITION_PAPERBACK_ISBN13,
  SECOND_EDITION_PAPERBACK_PAGES,
  SECOND_EDITION_PAPERBACK_PUBLISHED_ISO,
  SECOND_EDITION_PAPERBACK_PUBLISHER,
  SECOND_EDITION_PAPERBACK_URL,
  SECOND_EDITION_PUBLISHED_ISO,
} from "@/lib/constants";

/** Stable Book @ids shared by every page that describes the handbook. */
export const FIRST_EDITION_BOOK_ID = `${buildAbsoluteUrl(HANDBOOK_PATH)}#book`;
export const SECOND_EDITION_BOOK_ID = `${buildAbsoluteUrl(SECOND_BOOK_PATH)}#book`;
export const SECOND_EDITION_KINDLE_WORK_ID = `${SECOND_EDITION_BOOK_ID}-kindle`;
export const SECOND_EDITION_PAPERBACK_WORK_ID = `${SECOND_EDITION_BOOK_ID}-paperback`;

const HANDBOOK_NAME = "Dental Practice Transitions Handbook";
const HANDBOOK_SUBTITLE =
  "A Blueprint for Buying and Selling Healthcare Practices in Different Economic Climates";

/**
 * Both handbook editions. Second Edition formats were verified on Amazon
 * Dec 10, 2026: Kindle (ASIN B0HRL1C1LZ, Nov 17, 273 pages) and paperback
 * (ASIN 0998174432, ISBN-13 9780998174433, Nov 10, 279 pages, Celebrity
 * Branding LLC). No Offer/price is emitted.
 */
export function handbookEditions() {
  const author = {
    "@type": "Person",
    "@id": "https://michaelnjodds.com/#person",
    name: "Michael Njo, DDS",
    url: "https://michaelnjodds.com/michael-njo-dds",
  };

  const kindleExample = {
    "@type": "Book",
    "@id": SECOND_EDITION_KINDLE_WORK_ID,
    bookEdition: "Second edition",
    bookFormat: "https://schema.org/EBook",
    datePublished: SECOND_EDITION_PUBLISHED_ISO,
    numberOfPages: 273,
    inLanguage: "en",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ASIN",
      value: SECOND_EDITION_ASIN,
    },
    ...(SECOND_EDITION_KINDLE_URL ? { url: SECOND_EDITION_KINDLE_URL } : {}),
    author,
  };

  const paperbackExample = {
    "@type": "Book",
    "@id": SECOND_EDITION_PAPERBACK_WORK_ID,
    bookEdition: "Second edition",
    bookFormat: "https://schema.org/Paperback",
    datePublished: SECOND_EDITION_PAPERBACK_PUBLISHED_ISO,
    numberOfPages: SECOND_EDITION_PAPERBACK_PAGES,
    inLanguage: "en",
    isbn: SECOND_EDITION_PAPERBACK_ISBN13,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ASIN",
      value: SECOND_EDITION_PAPERBACK_ASIN,
    },
    url: SECOND_EDITION_PAPERBACK_URL,
    publisher: {
      "@type": "Organization",
      name: SECOND_EDITION_PAPERBACK_PUBLISHER,
    },
    author,
  };

  const sameAs = [
    SECOND_EDITION_KINDLE_URL,
    SECOND_EDITION_PAPERBACK_URL,
  ].filter((url): url is string => Boolean(url));

  return [
    {
      "@type": "Book",
      "@id": FIRST_EDITION_BOOK_ID,
      name: HANDBOOK_NAME,
      alternativeHeadline: HANDBOOK_SUBTITLE,
      bookEdition: "First edition",
      isbn: "1627878718",
      url: DENTAL_TRANSITIONS_HANDBOOK_URL,
      inLanguage: "en",
      author,
    },
    {
      "@type": "Book",
      "@id": SECOND_EDITION_BOOK_ID,
      name: `${HANDBOOK_NAME}, Second Edition`,
      alternativeHeadline: HANDBOOK_SUBTITLE,
      bookEdition: "Second edition",
      datePublished: SECOND_EDITION_PAPERBACK_PUBLISHED_ISO,
      inLanguage: "en",
      url: buildAbsoluteUrl(SECOND_BOOK_PATH),
      ...(sameAs.length ? { sameAs } : {}),
      author,
      editor: { "@type": "Person", name: "Catrise Austin" },
      contributor: { "@type": "Person", name: "Glenn Vo" },
      award: "#1 Best Seller in Dentistry on Amazon (November 2026)",
      workExample: [kindleExample, paperbackExample],
    },
  ];
}

/** Dr. Njo's personal Second Edition video. Stable @id lives on the second-edition page. */
export function handbookPersonalVideo() {
  return {
    "@type": "VideoObject",
    "@id": `${buildAbsoluteUrl(SECOND_BOOK_PATH)}#book-trailer`,
    name: HANDBOOK_PERSONAL_VIDEO.name,
    description: HANDBOOK_PERSONAL_VIDEO.description,
    thumbnailUrl: buildAbsoluteUrl(HANDBOOK_PERSONAL_VIDEO.posterSrc),
    contentUrl: buildAbsoluteUrl(HANDBOOK_PERSONAL_VIDEO.src),
    uploadDate: HANDBOOK_PERSONAL_VIDEO.uploadDate,
    duration: HANDBOOK_PERSONAL_VIDEO.durationIso,
    inLanguage: "en",
    about: { "@id": SECOND_EDITION_BOOK_ID },
  };
}
