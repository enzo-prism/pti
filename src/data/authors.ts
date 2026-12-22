import { DR_NJO_HEADSHOT } from "@/data/drNjoHeadshot";
import { MICHAEL_NJO_WEBSITE_URL } from "@/lib/constants";

export type AuthorProfile = {
  name: string;
  type: "Person" | "Organization";
  role?: string;
  bio?: string;
  url?: string;
  image?: string;
  website?: string;
  sameAs?: string[];
};

const AUTHOR_PROFILES: Record<string, AuthorProfile> = {
  "Michael Njo, DDS": {
    name: "Michael Njo, DDS",
    type: "Person",
    role: "Founder, Practice Transitions Institute",
    bio: "Dental practice transition expert, author, and educator with 30+ years in clinical dentistry, guiding dentists through valuations, sales, ownership transitions, and early-career decision making.",
    url: "/drnjo",
    image: DR_NJO_HEADSHOT.src,
    website: MICHAEL_NJO_WEBSITE_URL,
    sameAs: [MICHAEL_NJO_WEBSITE_URL],
  },
  "Practice Transitions Institute": {
    name: "Practice Transitions Institute",
    type: "Organization",
    role: "Practice Transitions Institute",
    bio: "A team of transition advisors helping dentists navigate valuations, sales, partnerships, and associateships.",
    url: "/about",
  },
};

export const getAuthorProfile = (name: string): AuthorProfile | undefined => {
  return AUTHOR_PROFILES[name];
};
