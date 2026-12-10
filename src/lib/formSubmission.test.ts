import { afterEach, describe, expect, it, vi } from "vitest";
import { liveLeadFormAction, submitLeadForm } from "./formSubmission";

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.NEXT_PUBLIC_SITE_ENV;
});

describe("confirmed form acceptance", () => {
  it("accepts the provider confirmation for multipart and JSON submissions", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true, next: "/thanks" }) });
    vi.stubGlobal("fetch", fetcher);
    await expect(submitLeadForm("https://formspree.io/f/example", new FormData())).resolves.toBeUndefined();
    await expect(submitLeadForm("https://formspree.io/f/example", "{}")).resolves.toBeUndefined();
    expect(fetcher.mock.calls[0][1].headers).not.toHaveProperty("Content-Type");
    expect(fetcher.mock.calls[1][1].headers["Content-Type"]).toBe("application/json");
    expect(fetcher.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
  });
  it.each([
    { ok: false, json: async () => ({ error: "over limit" }) },
    { ok: true, json: async () => ({ ok: false }) },
    { ok: true, json: async () => ({ errors: [{ message: "verification required" }] }) },
    { ok: true, json: async () => { throw new SyntaxError("HTML response"); } },
  ])("rejects unconfirmed acceptance instead of counting a lead", async (response) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response));
    await expect(submitLeadForm("https://formspree.io/f/example", "{}")).rejects.toThrow();
  });

  it("does not POST to the provider on the public preview site", async () => {
    process.env.NEXT_PUBLIC_SITE_ENV = "dev";
    const fetcher = vi.fn();
    vi.stubGlobal("fetch", fetcher);
    await expect(
      submitLeadForm("https://formspree.io/f/example", "{}")
    ).resolves.toBeUndefined();
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("omits the native Formspree action on the public preview site", () => {
    expect(liveLeadFormAction("https://formspree.io/f/example")).toBe(
      "https://formspree.io/f/example"
    );
    process.env.NEXT_PUBLIC_SITE_ENV = "dev";
    expect(liveLeadFormAction("https://formspree.io/f/example")).toBeUndefined();
  });
});
