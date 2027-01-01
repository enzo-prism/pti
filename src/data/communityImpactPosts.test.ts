import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { communityImpactPosts } from "./communityImpactPosts";
import { rawEvents } from "./events";
import { blogPosts, getBlogMetaDescription, getBlogMetaTitle } from "./blogPosts";

const getPost = (slug: string) => {
  const post = communityImpactPosts.find((candidate) => candidate.slug === slug);
  if (!post) throw new Error(`Missing community post: ${slug}`);
  return post;
};

describe("community impact posts", () => {
  it("features the New Year greeting as the latest post with its complete square graphic and social links", () => {
    const post = getPost("happy-new-year-2027");
    expect(post).toMatchObject({
      id: 87,
      title: "Happy New Year 2027",
      category: "Holidays and Personal",
      date: "2027-01-01",
      author: "Michael Njo, DDS",
      featuredImage: "/lovable-uploads/drnjo-2027/happy-new-year-2027.webp",
      featuredImageFit: "contain",
      featuredImageWidth: 1254,
      featuredImageHeight: 1254,
    });
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    expect([...communityImpactPosts, ...blogPosts].sort((a, b) => b.date.localeCompare(a.date))[0].slug).toBe(post.slug);
    expect([...communityImpactPosts, ...blogPosts].filter((item) => item.slug === post.slug || item.id === post.id)).toHaveLength(1);
    for (const fragment of [
      "Happy New Year 2027! 🥂",
      "“Retire as you go.”",
      "May 2027 bring you and your loved ones an abundance of blessings",
      "With gratitude and warmest wishes,",
      "Practice Transitions Institute™",
      "Dental Strategies™",
      "https://www.facebook.com/permalink.php?story_fbid=pfbid02cNeLRpcMj2knmpBsgZTq4E8ED74GQ7rckcR7Dkvy7QnA1g9p1k56ykygv4NLFGbsl&id=61585387898445",
      "https://www.instagram.com/njodentalstrategies/p/DhqoWHnhRcw/",
      "https://www.linkedin.com/feed/update/urn:li:activity:7544803077573488641/",
    ]) {
      expect(post.content).toContain(fragment);
    }
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
  });

  it("publishes the December 31 Mouthpiece life-cycles article with the scan, square graphic, and social links", () => {
    const post = getPost("mouthpiece-life-cycles-of-a-dentist");
    expect(post).toMatchObject({
      id: 85,
      title:
        "Mouthpiece Life Cycles Article — The Life Cycles of a Dentist: Are You Preparing for What Comes Next?",
      category: "Community Impact",
      date: "2026-12-31",
      author: "Michael Njo, DDS",
      featuredImage: "/lovable-uploads/drnjo-2026/mouthpiece-fall-2026-life-cycles-square.webp",
      featuredImageFit: "contain",
      featuredImageWidth: 1080,
      featuredImageHeight: 1080,
    });
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    expect(
      existsSync(
        resolve("public/lovable-uploads/drnjo-2026/mouthpiece-fall-2026-life-cycles-page1.webp"),
      ),
    ).toBe(true);
    expect([...blogPosts, ...communityImpactPosts].filter((item) => item.slug === post.slug || item.id === post.id)).toHaveLength(1);
    expect(getBlogMetaTitle(post)).toBe("Mouthpiece: Life Cycles of a Dentist");
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
    expect(post.excerpt).toBe(
      'My article, "The Life Cycles of a Dentist: Are You Preparing for What Comes Next?", is in the Fall 2026 issue of Mouthpiece from The Peninsula Dental Society.',
    );
    for (const text of [
      "eight life cycles: Formation, Launch, the Ownership Decision, Growth, Peak Performance, Conversion, Exit, and Renewal",
      "A transition isn't one transaction at the end of a career.",
      "give your career an annual checkup",
      'src="/lovable-uploads/drnjo-2026/mouthpiece-fall-2026-life-cycles-page1.webp"',
      'width="1236"',
      'height="1600"',
      "https://www.facebook.com/photo/?fbid=122161668717179596",
      "https://www.instagram.com/p/DhoDy31uNC5/",
      "https://www.linkedin.com/feed/update/urn:li:activity:7544441110463631360/",
    ]) {
      expect(post.content).toContain(text);
    }
  });

  it("archives the December 30 seminar reminder without presenting the expired $150 offer as live", async () => {
    const post = getPost("pti-2027-seminar-series-dec-30");
    expect(post).toMatchObject({
      id: 86,
      title: "PTI 2027 Seminar Series — December 30 Update",
      category: "Community Impact",
      date: "2026-12-30",
      author: "Michael Njo, DDS",
      featuredImage: "/lovable-uploads/drnjo-2026/sf-seminar-jul-2026-presenting.webp",
      featuredImageFit: "contain",
      featuredImageAspect: "portrait",
      featuredImageWidth: 1200,
      featuredImageHeight: 1600,
    });
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    expect(existsSync(resolve("public/lovable-uploads/drnjo-2026/pti-2027-seminar-series-dec-30.webp"))).toBe(true);
    expect(post.excerpt).toContain("the $150 early-bird offer ended December 31");
    expect(post.excerpt).not.toMatch(/don't miss out|last chance to save/i);
    expect(post.title).not.toMatch(/last chance to save/i);
    expect(post.content).toContain("This page archives my December 30, 2026 social post");
    expect(post.content).toContain("The $150 early-bird offer in that post ended December 31, 2026.");
    expect(post.content).toContain("registration remains open at the standard rate");
    expect(post.content).toContain('src="/lovable-uploads/drnjo-2026/pti-2027-seminar-series-dec-30.webp"');
    expect(post.content).toContain('width="1080" height="1080"');
    expect(post.content).not.toMatch(/don't miss out/i);
    expect(post.content).not.toMatch(/offer ends december 31/i);
    for (const fragment of [
      "Anaheim — Friday, March 12, 2027",
      "San Francisco — Friday, July 30, 2027",
      "Sacramento — Friday, October 15, 2027",
      "[View seminar dates and registration](/events/practice-transition-seminar)",
      "https://www.facebook.com/photo/?fbid=122161558767179596",
      "https://www.instagram.com/p/DhlewGwNUj9/",
      "https://www.linkedin.com/feed/update/urn:li:share:7544079229693444096/",
    ]) {
      expect(post.content).toContain(fragment);
    }
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
    expect([...blogPosts, ...communityImpactPosts].filter((item) => item.slug === post.slug || item.id === post.id)).toHaveLength(1);
    const { buildEventListing } = await import("./events");
    const card = buildEventListing(new Date("2027-01-01T12:00:00-08:00")).find((event) => event.isEventGroup);
    expect(card?.relatedLinks).toContainEqual(
      expect.objectContaining({ href: "/blog/" + post.slug })
    );
    expect(JSON.stringify(card?.relatedLinks)).not.toMatch(/end-of-year savings/i);
  });

  it("publishes the December 29 Festival invitation and links it from the existing January 16 event", () => {
    const post = getPost("dental-entrepreneur-fest-2027-kickoff");
    expect(post).toMatchObject({ title: "Dental Entrepreneur Fest 2027 — Kick Off 2027 in Orlando", date: "2026-12-29", featuredImage: "/lovable-uploads/drnjo-2026/dental-entrepreneur-fest-2027-panelist.webp", featuredImageFit: "contain", featuredImageWidth: 1254, featuredImageHeight: 1254 });
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    expect([...blogPosts, ...communityImpactPosts].filter((item) => item.slug === post.slug || item.id === post.id)).toHaveLength(1);
    const readable = post.content.replace("[DentalEntrepreneurFest.com](https://dentalentrepreneurfest.com/)", "DentalEntrepreneurFest.com");
    expect(readable.split("\n\n").slice(0, 3)).toEqual([
      "Looking for a strong way to kick off 2027? Join me on Saturday, January 16 at Dental Entrepreneur Fest 2027 at the Renaissance Orlando at SeaWorld.",
      "I'm excited to be on the panel alongside fellow practice owners, coaches, consultants, speakers, and industry builders. Whether you're growing a practice, building a dental business, or exploring what's next in your career, it's a great room to exchange ideas, ask real questions, and discover new collaborations.",
      "Check out DentalEntrepreneurFest.com or scan the QR code on the graphic to grab your spot—hope to see you in Orlando!",
    ]);
    for (const href of ["https://www.facebook.com/photo/?fbid=122161460715179596", "https://www.instagram.com/p/Dhi6iP6Bbsz/", "https://www.linkedin.com/feed/update/urn:li:share:7543716609631350785/"]) expect(post.content).toContain(href);
    const festival = rawEvents.filter((event) => event.date === "January 16, 2027" && event.title === "Dental Entrepreneur Fest 2027");
    expect(festival).toHaveLength(1);
    expect(festival[0].relatedLinks).toContainEqual(expect.objectContaining({ href: "/blog/" + post.slug }));
    expect(festival[0].relatedLinks).toContainEqual(expect.objectContaining({ href: "/blog/dental-entrepreneur-fest-2027-panelist" }));
  });

  it("keeps the Christmas greeting in the news feed with the complete square graphic", () => {
    const post = getPost("merry-christmas-2026");
    expect(post).toMatchObject({ date: "2026-12-25", featuredImageFit: "contain", featuredImageWidth: 1254, featuredImageHeight: 1254 });
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    expect(post.content).toContain("After all, the greatest gift we can give one another is our time.");
    for (const id of ["122161059249179596", "DhYmGDKv5kt", "7542266577489084416"]) {
      expect(post.content).toContain(id);
    }
    expect([...blogPosts, ...communityImpactPosts].filter((item) => item.slug === post.slug || item.id === post.id)).toHaveLength(1);
  });

  it("publishes the December 24 Justus Williams testimonial news post with its card and social links", () => {
    const post = getPost("testimonial-justus-williams-dec-24");
    expect(post).toMatchObject({ title: "Testimonial – Justus Williams", category: "Testimonials", date: "2026-12-24", featuredImageFit: "contain", featuredImageWidth: 1080, featuredImageHeight: 1080 });
    expect(post.featuredImage).toBe("/lovable-uploads/drnjo-2026/testimonial-justus-williams-dec-24.webp");
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    for (const text of [
      "Grateful for kind words like these from Justus Williams, who bought his first practice.",
      "“Michael has made this such a smooth process for me. He knew my inexperience, but still guided and protected my decision making. I felt that everything was fairly and graciously handled. I am so grateful for his guidance. I am happy I was able to buy my first practice with Michael.”",
      "— Justus Williams, Practice Buyer",
      "[https://practicetransitionsinstitute.com/testimonials](https://practicetransitionsinstitute.com/testimonials)",
      "pfbid0m6cS5eoMtzSAQKzUpBrTDmkFAtFATSBpRjkY6UR89z93nH9MKHrtjmqBik6dVut3l",
      "DhWBp2HhZB3",
      "7541904200218128385",
    ]) {
      expect(post.content).toContain(text);
    }
    // The quote stays a single entry on the testimonials pages; this post is a separate news item.
    expect([...blogPosts, ...communityImpactPosts].filter((item) => item.slug === "testimonial-justus-williams-dec-24")).toHaveLength(1);
  });

  it("publishes the December 23 Backstage Business Spotlight news post with its card and social links", () => {
    const post = getPost("backstage-business-spotlight-dec-23");
    expect(post).toMatchObject({ title: "Backstage Business Spotlight", date: "2026-12-23", featuredImageFit: "contain", featuredImageWidth: 1080, featuredImageHeight: 1350 });
    expect(post.featuredImage).toBe("/lovable-uploads/drnjo-2026/backstage-business-spotlight-dec-23.webp");
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    for (const text of [
      "Honored to be featured in the Backstage Business Spotlight.",
      "Through Dental Strategies, I help dentists confidently navigate buying, selling, and transitioning practice ownership—practice valuations, succession planning, exit strategy, acquisitions, sales, and buy-in or buy-out guidance.",
      "Grateful to The Backstage Pass for the spotlight. You can learn more at backstagedentistry.com.",
      "pfbid02KMvfZtuPq7ehF3PsMhTAYDXmG9Ywws9wwU8bHRhEtA5og5moqPaANbQGQymDmpQfl",
      "DhTcYxEx3RY",
      "7541543183013433344",
    ]) {
      expect(post.content).toContain(text);
    }
    expect(blogPosts.some((item) => item.slug === "backstage-business-spotlight-michael-njo") || communityImpactPosts.some((item) => item.slug === "backstage-business-spotlight-michael-njo")).toBe(true);
  });

  it("links the December 22 PTI 2027 Seminar Series announcement from the seminar card on /events", async () => {
    const post = getPost("pti-2027-seminar-series");
    expect(post).toMatchObject({
      date: "2026-12-22",
      dateModified: "2027-01-01",
      featuredImageFit: "contain",
      featuredImageWidth: 1080,
      featuredImageHeight: 1080,
    });
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    expect(post.excerpt).not.toMatch(/don't miss out/i);
    expect(post.content).not.toMatch(/don't miss out/i);
    expect(post.content).not.toMatch(/offer ends december 31/i);
    expect(post.content).not.toMatch(/\$197 for each additional attendee, ended/i);
    for (const fragment of [
      "Anaheim — March 12, 2027",
      "San Francisco — July 30, 2027",
      "Sacramento — October 15, 2027",
      "$247 for the first participant ($150 off the regular $397)",
      "additional attendees are $197 each",
      "ended December 31, 2026",
      "/blog/pti-2027-seminar-series-dec-30",
      "pfbid0FjUhW79ecZWPXxLGi9gcntS3ADXCVpxdTTAZhHpRaNHL6zoczv5sC4zyiTu1kMvSl",
      "DhQ4NPXNbqi",
      "7541180120640843779",
    ]) {
      expect(post.content).toContain(fragment);
    }
    const { buildEventListing } = await import("./events");
    const card = buildEventListing(new Date("2026-12-22T12:00:00-08:00")).find((event) => event.isEventGroup);
    expect(card?.relatedLinks).toContainEqual(expect.objectContaining({ href: "/blog/" + post.slug }));
  });

  it("links the December 21 panel announcement from the existing festival event", () => {
    const post = getPost("dental-entrepreneur-fest-2027-panelist");
    expect(post).toMatchObject({ date: "2026-12-21", featuredImageFit: "contain", featuredImageWidth: 1254, featuredImageHeight: 1254 });
    expect(existsSync(resolve("public" + post.featuredImage))).toBe(true);
    const festival = rawEvents.filter((event) => event.id === "dental-entrepreneur-fest-2027");
    expect(festival).toHaveLength(1);
    expect(festival[0].relatedLinks).toContainEqual(expect.objectContaining({ href: "/blog/" + post.slug }));
    for (const id of ["dentalentrepreneurfest.com", "pfbid02mEafpHSL", "DhOTxtpPYGu", "7540818627487473665"]) {
      expect(post.content).toContain(id);
    }
  });

  it("keeps the 20 approved photo entries distinct and the listing payload small", async () => {
    const { toBlogPostSummary } = await import("./blogPosts");
    const entries = communityImpactPosts.flatMap((post) => post.moments ?? []);
    expect(entries).toHaveLength(20);
    expect(new Set(entries.map((entry) => entry.id)).size).toBe(20);
    for (const entry of entries) {
      expect(entry.text && entry.alt && existsSync(resolve("public" + entry.src)), entry.id).toBe(true);
    }
    expect(toBlogPostSummary(getPost("when-clients-become-friends"))).not.toHaveProperty("moments");
  });

  it("preserves Tony’s three post links and the captioned film assets", () => {
    const post = getPost("tony-choi-practice-sale");
    for (const id of ["Dg-2IAmRs6z", "7538643969971269632", "pfbid02SZKeruTup"]) {
      expect(post.content).toContain(id);
    }
    expect(getPost("reinvention").featuredImage).toBe("/media/stories/reinvention.webp");
    for (const ext of ["mp4", "vtt", "webp"]) {
      expect(existsSync(resolve("public/media/stories/reinvention." + ext))).toBe(true);
    }
  });


  it("publishes Dr. Njo's December 16 #1 Best Seller Book post as news with his text, graphic and links, under the default byline", () => {
    const post = getPost("best-seller-book");
    expect(post).toMatchObject({ id: 69, title: "#1 Best Seller Book", category: "Community Impact", date: "2026-12-16", author: "Michael Njo, DDS" });
    expect(post.byline).toBeUndefined();
    for (const text of [
      "My dear friend and colleague Nancy Coy shared that my new book, Dental Practice Transitions Handbook: A Blueprint for Buying and Selling Healthcare Practices in Different Economic Climates, Second Edition, made the #1 Best Seller in Dentistry on Amazon Kindle.",
      "Thank you to my colleagues, friends, clients, and future clients for ordering my book. Happy reading and learning!",
    ]) expect(post.content).toContain(text);
    for (const url of [
      "https://www.amazon.com/dp/B0HRL1C1LZ",
      "https://www.facebook.com/permalink.php?story_fbid=pfbid02eHhfAm6wQZafvc77QxuwACRkQ9AhyqVUAWLDT9bdtVRX2wG7u6Thr3HbqREeGrNnl&id=61585387898445",
      "https://www.instagram.com/njodentalstrategies/p/DhBbYV1pPdo/",
      "https://www.linkedin.com/feed/update/urn:li:share:7539005232354181126/",
    ]) expect(post.content).toContain(url);
    expect(post).toMatchObject({ featuredImage: "/lovable-uploads/drnjo-2026/best-seller-book.webp", featuredImageWidth: 595, featuredImageHeight: 1020 });
    expect(existsSync(resolve(process.cwd(), "public" + post.featuredImage))).toBe(true);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
    const ids = [...communityImpactPosts, ...blogPosts].map((candidate) => candidate.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("publishes the December 14 Nancy Kay Coy episode with its poster and original links", () => {
    const post = getPost("nancy-kay-coy-podcast");
    expect(post).toMatchObject({ date: "2026-12-14", youtubeId: "35AYmBafq7A", featuredImageWidth: 1280, featuredImageHeight: 720 });
    expect(existsSync(resolve(process.cwd(), "public" + post.featuredImage))).toBe(true);
    for (const id of ["35AYmBafq7A", "7538279530529042432", "122159972025179596", "Dg8zCtURBsu"]) {
      expect(post.content).toContain(id);
    }
  });

  it("publishes Dr. Njo's December 11 Grok Bot shout-out and Hy Smith Loom video posts with his text, graphics and social links, under the default byline", () => {
    const grok = getPost("grok-bot-shout-out-thank-you-dr-glenn-vo");
    expect(grok).toMatchObject({ id: 67, title: "Grok Bot Shout-Out: Thank You, Dr. Glenn Vo", category: "Community Impact", date: "2026-12-11", author: "Michael Njo, DDS" });
    expect(grok.byline).toBeUndefined();
    for (const text of [
      "I’ll be honest: I’m amazed at how well my Grok Bots are working for me.",
      "There’s even one that helps me practice piano.",
      "And a special shout-out and thank-you to Dr. Glenn Vo of Nifty Thrifty Dentists!",
      "After 3+ decades in dentistry, I can tell you: good help makes all the difference.",
      "#GrokBot #AI #DentalPractice #Dentistry #NiftyThriftyDentists #PracticeTransitions",
    ]) expect(grok.content).toContain(text);
    for (const url of [
      "https://www.facebook.com/permalink.php?story_fbid=pfbid031CNLf1Utpn7Yc1od2utixKjg9VjzQf5EtUQmQ9MzjgDs6A7cCAZSKWbjLuUAgRSLl&id=61585387898445",
      "https://www.instagram.com/p/Dg0pjNUOwa0/",
      "https://www.linkedin.com/posts/michael-njo-dds_grokbot-ai-dentalpractice-share-7537192490890702848-QRQ9/",
    ]) expect(grok.content).toContain(url);
    expect(grok).toMatchObject({ featuredImage: "/lovable-uploads/drnjo-2026/grok-bot-shout-out-thank-you-dr-glenn-vo.webp", featuredImageWidth: 1080, featuredImageHeight: 1080 });

    const hy = getPost("hy-smith-loom-video");
    expect(hy).toMatchObject({ id: 66, title: "Hy Smith Loom Video", category: "Community Impact", date: "2026-12-11", author: "Michael Njo, DDS" });
    expect(hy.byline).toBeUndefined();
    expect(hy.content).toContain("My mentor and friend Hy Smith spent more than forty years at the Pride Institute, and a lot of what I teach comes from what I learned from him. In this short video, I talk about why I wrote the Second Edition of the Dental Practice Transitions Handbook, and the lessons from Hy that shaped it.");
    expect(hy.content).toContain("https://www.loom.com/share/7ad6f36081534b06bb17a1f0883db0ab");
    expect(hy.content).not.toContain("<iframe");
    for (const url of [
      "https://www.facebook.com/reel/1180405291144310",
      "https://www.instagram.com/njodentalstrategies/reel/Dgz-0zePGvX/",
      "https://www.linkedin.com/feed/update/urn:li:activity:7537165189016719360/",
    ]) expect(hy.content).toContain(url);
    expect(hy.content).not.toContain("2100361597338220");
    expect(hy.featuredImage).toBe("/lovable-uploads/drnjo-2026/hy-smith-loom-video.webp");

    for (const post of [grok, hy]) {
      expect(existsSync(resolve(process.cwd(), "public" + post.featuredImage))).toBe(true);
      expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
      expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
    }
    const ids = [...communityImpactPosts, ...blogPosts].map((candidate) => candidate.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("publishes Dr. Njo's TPDS 2027 Leadership Council post with his square graphic and social links, under the default byline", () => {
    const post = getPost("tpds-2027-leadership-council");
    expect(post).toMatchObject({
      id: 65,
      title: "TPDS 2027 Leadership Council",
      category: "Community Impact",
      date: "2026-12-10",
      author: "Michael Njo, DDS",
    });
    expect(post.byline).toBeUndefined();
    expect(post.content).toContain("appointed to the 2027 Leadership Council of The Peninsula Dental Society (TPDS)");
    expect(post.content).toContain("Dr. Jennifer Silvers");
    expect(post.content).toContain("#PeninsulaDentalSociety #TPDS #Leadership #Dentistry #DentalCommunity");
    for (const url of [
      "https://www.facebook.com/permalink.php?story_fbid=pfbid0rq3E574QuE2xwiiRpPin1Toqe82T5D6ZHp9WzixAcE9GgXUwyyg4h64ynKHcx7epl&id=61585387898445",
      "https://www.instagram.com/p/DgyBwK-hKxE/",
      "https://www.linkedin.com/posts/michael-njo-dds_peninsuladentalsociety-tpds-leadership-share-7536891890923909120-NEa7",
    ]) {
      expect(post.content).toContain(url);
    }
    expect(post.featuredImage).toBe("/lovable-uploads/drnjo-2026/tpds-2027-leadership-council.webp");
    expect(post).toMatchObject({ featuredImageWidth: 1080, featuredImageHeight: 1080 });
    expect(existsSync(resolve(process.cwd(), "public" + post.featuredImage))).toBe(true);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
    const ids = [...communityImpactPosts, ...blogPosts].map((candidate) => candidate.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("publishes Dr. Njo's thank-you for Dr. Howard Farran's Second Edition review with his December 10 Dentaltown graphic and social links", () => {
    const post = getPost("dr-howard-farran-reviews-second-edition");
    expect(post).toMatchObject({
      id: 57,
      title: "Howard Farran Dentaltown Review",
      date: "2026-12-10",
      author: "Michael Njo, DDS",
    });
    expect(post.byline).toBe("Dr. Njo");
    expect(post.content).toContain("Dr. Howard Farran’s review of the second edition");
    expect(post.content).toContain("Most dentists will sell a practice once.");
    expect(post.content).toContain("https://www.amazon.com/dp/B0HRL1C1LZ");
    expect(post.content).not.toMatch(/dentaltown\.com/i);
    expect(post.featuredImage).toBe("/lovable-uploads/drnjo-2026/howard-farran-dentaltown-review.webp");
    expect(post).toMatchObject({ featuredImageWidth: 1080, featuredImageHeight: 1350, dateModified: "2026-12-10" });
    expect(post.content).toContain("starting that conversation early gives you more time to decide what matters to you and your family.");
    for (const url of [
      "https://www.facebook.com/permalink.php?story_fbid=pfbid02wcefh4hMPGNrAGZhgQwaj6WZFtevqdj2QewM8TUH7LrWXciB7gv8qL4tEzZJCkWal&id=61585387898445",
      "https://www.instagram.com/p/DgxYtv0pbXc/",
      "https://www.linkedin.com/feed/update/urn:li:activity:7536801625341022209/",
    ]) {
      expect(post.content).toContain(url);
    }
    expect(existsSync(resolve(process.cwd(), `public${post.featuredImage}`))).toBe(true);
    expect(
      existsSync(
        resolve(process.cwd(), "public/lovable-uploads/drnjo-2026/howard-farran-dentaltown-review.png")
      )
    ).toBe(true);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
  });

  it("publishes the Next Level CEO TV feature with sourced links and Dr. Njo's portrait", () => {
    const post = getPost("dr-michael-njo-featured-on-next-level-ceo-tv");
    expect(post).toMatchObject({
      id: 56,
      date: "2026-12-01",
      category: "Community Impact",
      author: "Practice Transitions Institute",
      featuredImage: "/lovable-uploads/drnjo-2026/dr-njo-headshot-2026.webp",
      featuredImageFit: "contain",
      featuredImageAspect: "portrait",
      featuredImageWidth: 766,
      featuredImageHeight: 920,
    });
    expect(post.title).toBe("Dr. Michael Njo Featured on Next Level CEO TV");
    expect(post.content).toContain("Dr. Michael Njo");
    expect(post.content).toContain("Daymond John");
    expect(post.content).toContain("https://cast.insidesuccesstv.com/michael-njo");
    expect(post.content).toContain(
      "https://www.courier-journal.com/press-release/story/262437/dr-michael-njo-featured-on-next-level-ceo-tv/"
    );
    expect(post.content).toContain(
      "Start preparing for a transition while you still have choices"
    );
    expect(post.cta).toBeUndefined();
    expect(post.sources).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          publisher: "The Courier-Journal",
          url: "https://www.courier-journal.com/press-release/story/262437/dr-michael-njo-featured-on-next-level-ceo-tv/",
        }),
        expect.objectContaining({
          publisher: "EIN Presswire",
          url: "https://www.einpresswire.com/article/960004636/dr-michael-njo-featured-on-next-level-ceo-tv",
        }),
        expect.objectContaining({
          url: "https://cast.insidesuccesstv.com/michael-njo",
        }),
      ])
    );
    expect(existsSync(resolve(process.cwd(), `public${post.featuredImage}`))).toBe(true);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
    expect(getBlogMetaTitle(post)).not.toContain("...");
    expect(getBlogMetaDescription(post)).not.toContain("...");
  });

  it("publishes the Second Edition #1 Best Seller thank-you with the circled close-up and Amazon link", () => {
    const post = getPost("dental-practice-transitions-handbook-second-edition-bestseller");
    expect(post).toMatchObject({ id: 55, date: "2026-11-18", featuredImageWidth: 2000, featuredImageHeight: 1065 });
    expect(post.content).toContain("/lovable-uploads/drnjo-2026/handbook-bestseller-circled-close-up.jpg");
    expect(post.content).toContain("https://www.amazon.com/dp/B0HRL1C1LZ");
    expect(post.cta).toBeUndefined();
    for (const file of [post.featuredImage, "/lovable-uploads/drnjo-2026/handbook-bestseller-circled-close-up.jpg"]) {
      expect(existsSync(resolve(process.cwd(), `public${file}`))).toBe(true);
    }
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
  });

  it("keeps identifiers unique across the combined blog listing", () => {
    const ids = [...communityImpactPosts, ...blogPosts].map((post) => post.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("preserves the supplied Peninsula merger update and full-frame photograph", () => {
    const post = getPost("peninsula-dental-society-merger");
    expect(post).toMatchObject({
      date: "2026-10-23",
      author: "Michael Njo, DDS",
      featuredImageFit: "contain",
      featuredImageWidth: 1448,
      featuredImageHeight: 1086,
    });
    expect(post.content).toBe("The results of collaboration—making organized dentistry stronger through the merger of SMCDS and MPDS. The Peninsula Dental Society emerges stronger, better connected, and better positioned to serve our members, our profession, and the communities we represent. Together, we are building a stronger future for dentistry!");
    expect(existsSync(resolve(process.cwd(), `public${post.featuredImage}`))).toBe(true);
    expect(post.cta).toBeUndefined();
  });

  it("lists the Diana Fat Board of Regents congratulations without an event CTA", () => {
    const post = getPost("diana-fat-board-of-regents");

    expect(post).toMatchObject({
      id: 47,
      slug: "diana-fat-board-of-regents",
      date: "2026-08-28",
      category: "Community Impact",
      featuredImage: "/lovable-uploads/drnjo-2026/diana-fat-board-of-regents.webp",
      featuredImageFit: "contain",
      featuredImageAspect: "portrait",
      featuredImageWidth: 1003,
      featuredImageHeight: 1568,
    });
    expect(post.slug).not.toBe("practice-blueprint-roseville-aug-2026");
    expect(post.featuredImageAlt).toMatch(/diana fat/i);
    expect(post.featuredImageAlt).toMatch(/board of regents/i);
    expect(post.content).toContain(
      "I am so proud to congratulate my longtime client of more than 20 years, Dr. Diana Fat, a distinguished Sacramento prosthodontist, on her appointment to the University of the Pacific Board of Regents."
    );
    expect(post.content).toContain(
      "Diana continues to make a meaningful difference in dentistry, in her community, and now for our alma mater. Congratulations, Diana—this honor is so well deserved!"
    );
    expect(post.content).toContain(
      "#UniversityOfThePacific #BoardOfRegents #PacificProud #DentalLeadership"
    );
    expect(post.content).not.toContain("/lovable-uploads/drnjo-2026/diana-fat-board-of-regents.webp");
    expect(post.content).not.toContain("<img");
    expect(post.content).not.toContain("object-fit:contain");
    expect(post.content).not.toContain("object-fit:cover");
    expect(post.content).not.toMatch(/sold out/i);
    expect(post.content).not.toMatch(/registration is open/i);
    expect(post.content).not.toMatch(/510D6834-AEC4-4FC4-B40C-4238A9859E99/i);
    expect(post.cta).toBeUndefined();
    expect(JSON.stringify(post)).not.toMatch(/eventbrite|stripe|sold out|registration is open/i);
    expect(JSON.stringify(post)).not.toMatch(/upcoming Roseville event/i);
    expect(
      existsSync(
        resolve(process.cwd(), "public/lovable-uploads/drnjo-2026/diana-fat-board-of-regents.webp")
      )
    ).toBe(true);
    expect(
      existsSync(
        resolve(process.cwd(), "public/lovable-uploads/drnjo-2026/diana-fat-board-of-regents.png")
      )
    ).toBe(false);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
  });

  it("adds Dr. Njo's December 18 social links to the Diana Fat post without changing its copy or date", () => {
    const post = getPost("diana-fat-board-of-regents");
    expect(post.date).toBe("2026-08-28");
    expect(post.dateModified).toBe("2026-12-18");
    expect(post.title).toBe("Congratulations, Dr. Diana Fat");
    for (const href of ["https://www.facebook.com/photo/?fbid=122160320649179596&set=a.122119981017179596", "https://www.instagram.com/njodentalstrategies/p/DhGlf2ytG5O/", "https://www.linkedin.com/feed/update/urn:li:activity:7539367463000621056/"]) {
      expect(post.content).toContain(href);
    }
    expect(post.content).toMatch(/\[Facebook\]\([^)]+\) · \[Instagram\]\([^)]+\) · \[LinkedIn\]\([^)]+\)/);
    expect(post.content.indexOf("#UniversityOfThePacific")).toBeLessThan(post.content.indexOf("[Facebook]"));
    expect(post.cta).toBeUndefined();
  });

  it("lists the Practice Blueprint Roseville recap without an upcoming-event CTA", () => {
    const post = getPost("practice-blueprint-roseville-aug-2026");

    expect(post).toBeDefined();
    expect(post).toMatchObject({
      id: 46,
      slug: "practice-blueprint-roseville-aug-2026",
      date: "2026-08-28",
      category: "Community Impact",
      featuredImage: "/lovable-uploads/drnjo-2026/poe-roseville-aug-2026.webp",
      featuredImageFit: "contain",
      featuredImageAspect: "portrait",
      featuredImageWidth: 864,
      featuredImageHeight: 1821,
    });
    expect(post.slug).not.toBe("panel-of-experts-dinner-roseville");
    expect(post.featuredImageAlt).toMatch(/practice blueprint/i);
    expect(post.content).toContain(
      "Great night with great Dentists and referral partners! Thank you Provide, Patterson, Kohan, and Carr for including me at this vibrant event."
    );
    expect(post.content).toContain(
      "It is so fun to enjoy an evening with Dentists who have dreams and a team that can realize those dreams!"
    );
    expect(post.content).toContain(
      "Thank you to my dear friend, colleague, and long time client Dr. Diana Fat for welcoming us to her family restaurant."
    );
    expect(post.content).toContain("/lovable-uploads/drnjo-2026/poe-roseville-aug-2026.webp");
    expect(post.content).toContain("object-fit:contain");
    expect(post.content).not.toContain("object-fit:cover");
    expect(post.content).not.toMatch(/sold out/i);
    expect(post.content).not.toMatch(/registration is open/i);
    expect(post.content).not.toMatch(/510D6834-AEC4-4FC4-B40C-4238A9859E99/i);
    expect(post.cta).toBeUndefined();
    expect(JSON.stringify(post)).not.toMatch(/eventbrite|stripe|sold out|registration is open/i);
    expect(JSON.stringify(post)).not.toMatch(/upcoming Roseville event/i);
    expect(
      existsSync(
        resolve(process.cwd(), "public/lovable-uploads/drnjo-2026/poe-roseville-aug-2026.webp")
      )
    ).toBe(true);
    expect(
      existsSync(
        resolve(process.cwd(), "public/lovable-uploads/drnjo-2026/poe-roseville-aug-2026.png")
      )
    ).toBe(false);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
  });

  it("lists the Bill and Mikki practice-match post without registration language", () => {
    const post = getPost("another-perfect-match");

    expect(post).toBeDefined();
    expect(post).toMatchObject({
      id: 45,
      slug: "another-perfect-match",
      date: "2026-08-25",
      featuredImage: "/lovable-uploads/drnjo-2026/bill-mikki-porch.webp",
      featuredImageFit: "contain",
      featuredImageAspect: "portrait",
      featuredImageWidth: 1199,
      featuredImageHeight: 1600,
    });
    expect(post.featuredImageAlt).toMatch(/brick house numbered 257/i);
    expect(post.content).toContain("Bill and Mikki");
    expect(post.content).toContain("Dugoni Business Club");
    expect(post.content).toContain("/lovable-uploads/drnjo-2026/bill-mikki-porch.webp");
    expect(post.content).toContain("/lovable-uploads/drnjo-2026/bill-mikki-trio.webp");
    expect(post.content).toContain("object-fit:contain");
    expect(post.content).not.toContain("object-fit:cover");
    expect(post.content).not.toMatch(/sold out/i);
    expect(post.content).not.toMatch(/registration is open/i);
    expect(post.cta).toBeUndefined();
    expect(JSON.stringify(post)).not.toMatch(/eventbrite|stripe|sold out|registration is open/i);
    expect(
      existsSync(resolve(process.cwd(), "public/lovable-uploads/drnjo-2026/bill-mikki-porch.webp"))
    ).toBe(true);
    expect(
      existsSync(resolve(process.cwd(), "public/lovable-uploads/drnjo-2026/bill-mikki-trio.webp"))
    ).toBe(true);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
  });

  it("keeps the Beyond the Chair Anaheim flyer post as a completed-event record", () => {
    const post = getPost("dental-practice-beyond-the-chair-anaheim");

    expect(post).toBeDefined();
    expect(post).toMatchObject({
      id: 44,
      slug: "dental-practice-beyond-the-chair-anaheim",
      date: "2026-08-24",
      featuredImage: "/lovable-uploads/drnjo-2026/promotional-flyer-dental-strategies.webp",
      featuredImageFit: "contain",
      featuredImageAspect: "portrait",
      featuredImageWidth: 1414,
      featuredImageHeight: 2000,
    });
    expect(post.featuredImageAlt).toMatch(/flyer/i);
    expect(post.content).toContain("September 25, 2026");
    expect(post.content).toContain("8:30 AM – 1:30 PM");
    expect(post.content).toContain("The Phillips Group");
    expect(post.content).toContain("2300 E. Katella Ave, Suite 405");
    expect(post.content).toContain("object-fit:contain");
    expect(post.content).not.toContain("object-fit:cover");
    // The session was September 25, 2026; the post must not keep selling it.
    expect(post.cta).toBeUndefined();
    expect(post.content).not.toMatch(/confirm a seat/i);
    expect(post.content).toContain("This session has taken place.");
    expect(post.content).toContain("[events page](/events)");
    expect(post.content).not.toMatch(/sold out/i);
    expect(post.content).not.toMatch(/registration is open/i);
    expect(JSON.stringify(post)).not.toMatch(/eventbrite|stripe|sold out|registration is open/i);
    expect(
      existsSync(
        resolve(
          process.cwd(),
          "public/lovable-uploads/drnjo-2026/promotional-flyer-dental-strategies.webp"
        )
      )
    ).toBe(true);
    expect(getBlogMetaTitle(post).length).toBeLessThanOrEqual(60);
    expect(getBlogMetaDescription(post).length).toBeLessThanOrEqual(160);
  });

  it("archives the August 14 recap without promoting the completed Roseville dinner as upcoming", () => {
    const post = getPost("panel-of-experts-dinner-roseville");

    expect(post).toBeDefined();
    expect(post?.date).toBe("2026-08-14");
    expect(post?.dateModified).toBe("2026-08-30");
    expect(post?.cta).toBeUndefined();
    expect(post?.content).toContain("August 27");
    expect(post?.content).toContain("Fats Asia Bistro");
    expect(post?.content).toContain("/blog/practice-blueprint-roseville-aug-2026");
    expect(post?.content).not.toContain("confirm current seat availability");
    expect(post?.content).not.toContain("Next event:");
    expect(post?.excerpt).not.toMatch(/on August 27/i);
    expect(post?.content).not.toMatch(/sold out/i);
    expect(post?.content).not.toMatch(/registration is open/i);
  });

  it("keeps the portrait dinner photos uncropped", () => {
    const post = getPost("panel-of-experts-dinner-roseville");

    expect(post?.featuredImageFit).toBe("contain");
    expect(post?.featuredImageAspect).toBe("portrait");
    expect(post?.featuredImageWidth).toBe(1476);
    expect(post?.featuredImageHeight).toBe(1968);
    expect(post?.content).not.toContain("object-fit:cover");
    expect(post?.content.match(/object-fit:contain/g)).toHaveLength(3);
  });

  it("does not keep an availability CTA after the Roseville dinner has passed", () => {
    const post = getPost("panel-of-experts-dinner-roseville");

    expect(post?.cta).toBeUndefined();
    expect(JSON.stringify(post)).not.toMatch(/Upcoming Roseville event/i);
    expect(JSON.stringify(post)).not.toMatch(/9 confirmed|nine confirmed/i);
    expect(JSON.stringify(post)).not.toContain("docs.google.com/forms");
  });
});
