// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { trackEvent } from "@/lib/analytics";
import { PracticeValueCalculator } from "./PracticeValueCalculator";

vi.mock("@/lib/analytics", () => ({ trackEvent: vi.fn(), trackSelectCta: vi.fn() }));

let root: Root;
let container: HTMLDivElement;
const fill = (id: string, value: string) => act(async () => {
  const el = container.querySelector<HTMLInputElement>("#" + id)!;
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
});
const advance = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.mocked(trackEvent).mockClear();
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  await act(async () => root.render(createElement(PracticeValueCalculator)));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("practice value calculator analytics", () => {
  it("waits for a visible result, including when the margin is corrected last", async () => {
    await fill("profit-margin", "101");
    await fill("annual-collections", "600000");
    await advance(1500);
    expect(container.textContent).not.toContain("Illustrative combined range");
    expect(trackEvent).not.toHaveBeenCalled();
    await fill("profit-margin", "20");
    expect(container.textContent).toContain("Illustrative combined range");
    await advance(1200);
    expect(trackEvent).toHaveBeenCalledExactlyOnceWith("calculate_practice_value", {
      practice_type: "general", collections_bucket: "500k_1m",
    });
  });

  it("uses the final type and bucket once, without sending input amounts", async () => {
    await fill("annual-collections", "6");
    await advance(800);
    await fill("annual-collections", "1,250,000");
    await advance(800);
    await act(async () => container.querySelector<HTMLElement>("#type-specialty")!.click());
    await advance(1199);
    expect(trackEvent).not.toHaveBeenCalled();
    await advance(1);
    await fill("annual-collections", "2100000");
    await advance(1500);
    expect(trackEvent).toHaveBeenCalledExactlyOnceWith("calculate_practice_value", {
      practice_type: "specialty", collections_bucket: "1m_2m",
    });
  });

  it("cancels pending calculations after invalid input or navigation", async () => {
    await fill("annual-collections", "400000");
    await advance(800);
    await fill("profit-margin", "");
    await advance(1500);
    await fill("annual-collections", "1000000001");
    await fill("profit-margin", "40");
    await advance(1500);
    await fill("annual-collections", "420000");
    await act(async () => root.render(null));
    await advance(1500);
    expect(trackEvent).not.toHaveBeenCalled();
  });
});
