import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import nextConfig from "../../next.config.mjs";

const layoutSource = readFileSync(
  join(process.cwd(), "src/app/layout.tsx"),
  "utf8"
);

const headerKeys = async () => {
  const headersFn = nextConfig.headers;
  if (typeof headersFn !== "function") {
    throw new Error("next.config.mjs must export headers()");
  }
  const headers = await headersFn();
  return headers.flatMap((entry: { headers: Array<{ key: string; value: string }> }) =>
    entry.headers.map((header) => `${header.key}: ${header.value}`)
  );
};

afterEach(() => {
  delete process.env.NEXT_PUBLIC_SITE_ENV;
});

describe("preview-site headers and chrome", () => {
  it("does not add robots or toolbar headers on the live site", async () => {
    delete process.env.NEXT_PUBLIC_SITE_ENV;
    const headers = await headerKeys();
    expect(headers.some((header) => header.startsWith("X-Robots-Tag:"))).toBe(
      false
    );
    expect(
      headers.some((header) => header.startsWith("x-vercel-skip-toolbar:"))
    ).toBe(false);
  });

  it("adds noindex and toolbar-skip headers when SITE_ENV is dev", async () => {
    process.env.NEXT_PUBLIC_SITE_ENV = "dev";
    const headers = await headerKeys();
    expect(headers).toContain("X-Robots-Tag: noindex, nofollow");
    expect(headers).toContain("x-vercel-skip-toolbar: 1");
  });

  it("mounts the preview banner from the root layout", () => {
    expect(layoutSource).toContain("PreviewSiteBanner");
    expect(layoutSource).toContain("metadataBase: new URL(CANONICAL_SITE_URL)");
  });
});
