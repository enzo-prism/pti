import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isDevPreviewSite, isIndexableDeployment } from "./siteEnv";

const ORIGINAL_ENV = { ...process.env };

beforeEach(() => {
  process.env = { ...ORIGINAL_ENV };
  delete process.env.NEXT_PUBLIC_SITE_ENV;
  delete process.env.NEXT_PUBLIC_VERCEL_ENV;
  delete process.env.VERCEL_ENV;
});

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
});

describe("site environment gating", () => {
  it("treats unset and production SITE_ENV as the live site", () => {
    vi.stubEnv("NODE_ENV", "production");

    expect(isDevPreviewSite()).toBe(false);
    expect(isIndexableDeployment()).toBe(true);

    process.env.NEXT_PUBLIC_SITE_ENV = "production";
    expect(isDevPreviewSite()).toBe(false);
    expect(isIndexableDeployment()).toBe(true);
  });

  it("marks NEXT_PUBLIC_SITE_ENV=dev as a preview even on a Vercel production deploy", () => {
    vi.stubEnv("NODE_ENV", "production");
    process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
    process.env.VERCEL_ENV = "production";
    process.env.NEXT_PUBLIC_SITE_ENV = "dev";

    expect(isDevPreviewSite()).toBe(true);
    expect(isIndexableDeployment()).toBe(false);
  });

  it("still blocks ordinary Vercel preview deployments", () => {
    vi.stubEnv("NODE_ENV", "production");
    process.env.NEXT_PUBLIC_VERCEL_ENV = "preview";

    expect(isDevPreviewSite()).toBe(false);
    expect(isIndexableDeployment()).toBe(false);
  });
});
