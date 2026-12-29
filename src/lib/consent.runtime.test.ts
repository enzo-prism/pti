// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ANALYTICS_CONSENT_STORAGE_KEY as key } from "./consent";

const blocked = () => { throw new DOMException("Storage unavailable", "SecurityError"); };
const reloadConsent = () => {
  vi.resetModules();
  return import("./consent");
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  history.replaceState({ routerState: "keep" }, "", "/events?origin=testing#register");
});
afterEach(() => { vi.restoreAllMocks(); });

describe("consent when preferences cannot be saved", () => {
  it("keeps an initial decline and preserves the router and URL", async () => {
    const prefs = await reloadConsent();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
    prefs.saveAnalyticsConsent("declined");
    expect(prefs.isGoogleAnalyticsAllowed()).toBe(false);
    expect(history.state).toEqual({ routerState: "keep", [key]: "declined" });
    expect(location.search + location.hash).toBe("?origin=testing#register");
    expect((await reloadConsent()).getAnalyticsConsent()).toBe("declined");
  });

  it.each(["throw", "ignore"])("does not revive a read-only acceptance when writes %s", async problem => {
    localStorage.setItem(key, "accepted");
    const prefs = await reloadConsent();
    expect(prefs.hasAnalyticsConsent()).toBe(true);
    const fail = problem === "throw" ? blocked : () => {};
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(fail);
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(fail);
    prefs.saveAnalyticsConsent("declined");
    expect(localStorage.getItem(key)).toBe("accepted");
    expect(prefs.hasAnalyticsConsent()).toBe(false);
    expect(prefs.isGoogleAnalyticsAllowed()).toBe(false);
    const reloaded = await reloadConsent();
    expect(reloaded.getAnalyticsConsent()).toBe("declined");
    expect(reloaded.isGoogleAnalyticsAllowed()).toBe(false);
    const { captureLeadAttribution } = await import("./leadAttribution");
    expect(captureLeadAttribution()).toEqual({ page_path: "/events" });
  });

  it("honors a refusal on another page in this tab if only local storage is read-only", async () => {
    localStorage.setItem(key, "accepted");
    const prefs = await reloadConsent();
    const write = Storage.prototype.setItem;
    const remove = Storage.prototype.removeItem;
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, k, v) {
      if (this === localStorage) blocked();
      write.call(this, k, v);
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(function (this: Storage, k) {
      if (this === localStorage) blocked();
      remove.call(this, k);
    });
    prefs.saveAnalyticsConsent("declined");
    history.replaceState({}, "", "/contact");
    const next = await reloadConsent();
    expect(next.isGoogleAnalyticsAllowed()).toBe(false);
    expect(next.hasAnalyticsConsent()).toBe(false);
    next.saveAnalyticsConsent("accepted");
    expect(sessionStorage.getItem(key)).toBeNull();
    expect(next.hasAnalyticsConsent()).toBe(true);
  });

  it("clears an older acceptance if removing the stale key still works", async () => {
    localStorage.setItem(key, "accepted");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
    const prefs = await reloadConsent();
    prefs.saveAnalyticsConsent("declined");
    expect(localStorage.getItem(key)).toBeNull();
    expect((await reloadConsent()).getAnalyticsConsent()).toBe("declined");
  });

  it("does not grant permission from history and clears the fallback on explicit opt-in", async () => {
    history.replaceState({ routerState: "keep", [key]: "accepted" }, "");
    const prefs = await reloadConsent();
    expect(prefs.getAnalyticsConsent()).toBe("unset");
    const storage = vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
    prefs.saveAnalyticsConsent("declined");
    expect(history.state[key]).toBe("declined");
    prefs.saveAnalyticsConsent("accepted");
    expect(prefs.hasAnalyticsConsent()).toBe(true);
    expect(history.state).toEqual({ routerState: "keep" });
    const fresh = await reloadConsent();
    expect(fresh.getAnalyticsConsent()).toBe("unset");
    storage.mockRestore();
    fresh.saveAnalyticsConsent("accepted");
    expect((await reloadConsent()).getAnalyticsConsent()).toBe("accepted");
  });

  it("still notifies the current page with storage and history both blocked", async () => {
    const prefs = await reloadConsent();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(blocked);
    vi.spyOn(history, "replaceState").mockImplementation(blocked);
    const watch = vi.fn(() => prefs.isGoogleAnalyticsAllowed());
    window.addEventListener(prefs.ANALYTICS_CONSENT_EVENT, watch, { once: true });
    prefs.saveAnalyticsConsent("declined");
    expect(watch).toHaveReturnedWith(false);
    expect(prefs.getAnalyticsConsent()).toBe("declined");
  });
});
