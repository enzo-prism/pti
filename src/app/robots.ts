import type { MetadataRoute } from "next";
import { CANONICAL_SITE_URL, buildAbsoluteUrl } from "@/lib/siteMetadata";
import { isIndexableDeployment } from "@/lib/siteEnv";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexableDeployment()) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: buildAbsoluteUrl("/sitemap.xml"),
    host: CANONICAL_SITE_URL,
  };
}
