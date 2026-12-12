// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ContactForm } from "./ContactForm";
import { trackContactFormSubmit } from "@/lib/analytics";

vi.mock("@/lib/analytics", () => ({
  trackContactFormStart: vi.fn(),
  trackContactFormSubmit: vi.fn(),
  trackPhoneCallClick: vi.fn(),
}));

let root: Root;
let container: HTMLDivElement;
const post = vi.fn<typeof fetch>();

beforeEach(async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("fetch", post);
  // Radix measures its checkbox with an API that jsdom does not implement.
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  await act(async () => root.render(createElement(ContactForm)));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

async function fill(name: string, value: string) {
  const field = container.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)!;
  const prototype = Object.getPrototypeOf(field);
  await act(async () => {
    Object.getOwnPropertyDescriptor(prototype, "value")!.set!.call(field, value);
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function submit() {
  await act(async () => {
    container.querySelector("form")!.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );
  });
}

it("displays validation errors and requires consent before sending an inquiry", async () => {
  await fill("email", "invalid");
  await fill("message", "x".repeat(3001));
  await submit();
  expect(container.textContent).toContain("Please enter a valid email address");
  expect(container.textContent).toContain("Please keep your message under 3000 characters");
  expect(post).not.toHaveBeenCalled();

  await fill("name", "  Preview Test  ");
  await fill("email", "preview@example.com");
  await fill("message", "  Please explain the consultation process.  ");
  await submit();
  expect(container.textContent).toContain("Please confirm the PTI team may contact you");
  expect(post).not.toHaveBeenCalled();

  await act(async () => container.querySelector<HTMLElement>('[role="checkbox"]')!.click());
  post.mockResolvedValueOnce(Response.json({ ok: true }));
  await submit();
  expect(post).toHaveBeenCalledOnce();
  const body = post.mock.calls[0][1]?.body as FormData;
  expect(body.get("name")).toBe("Preview Test");
  expect(body.get("message")).toBe("Please explain the consultation process.");
  expect(trackContactFormSubmit).toHaveBeenCalledOnce();
  expect(container.textContent).toContain("your message is on its way");
});
