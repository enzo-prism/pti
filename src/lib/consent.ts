export const ANALYTICS_CONSENT_STORAGE_KEY = "pti_analytics_consent_v1";
export const ANALYTICS_CONSENT_EVENT = "pti:analytics-consent-change";
export const OPEN_COOKIE_PREFERENCES_EVENT = "pti:open-cookie-preferences";

export type AnalyticsConsent = "accepted" | "declined" | "unset";
type Choice = Exclude<AnalyticsConsent, "unset">;

// Keep an explicit choice effective in this document if storage refuses it.
let inPageChoice: Choice | undefined;

export const parseAnalyticsConsent = (
  value: string | null | undefined
): AnalyticsConsent => {
  if (value === "accepted" || value === "declined") {
    return value;
  }

  return "unset";
};

export const getAnalyticsConsent = (): AnalyticsConsent => {
  if (typeof window === "undefined") {
    return "unset";
  }
  if (inPageChoice) return inPageChoice;

  // A tab can still remember a refusal when persistent storage is read-only.
  try {
    if (window.sessionStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY) === "declined") {
      return "declined";
    }
  } catch {
    // Try the current history entry next.
  }

  // Only a decline may travel through the reload that unloads replay scripts.
  // A read-only browser may still return an older acceptance from localStorage.
  try {
    if (window.history?.state?.[ANALYTICS_CONSENT_STORAGE_KEY] === "declined") {
      inPageChoice = "declined";
      return inPageChoice;
    }
  } catch {
    // The browser may still allow localStorage.
  }

  try {
    return parseAnalyticsConsent(
      window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY)
    );
  } catch {
    return "unset";
  }
};

/** Google Analytics is opt-out; replay/behavior providers remain opt-in. */
export const isGoogleAnalyticsAllowed = (): boolean => getAnalyticsConsent() !== "declined";

export const hasAnalyticsConsent = (): boolean =>
  getAnalyticsConsent() === "accepted";

export const saveAnalyticsConsent = (consent: Choice) => {
  if (typeof window === "undefined") {
    return;
  }

  const key = ANALYTICS_CONSENT_STORAGE_KEY;
  let saved = false;
  try {
    window.localStorage.setItem(key, consent);
    saved = window.localStorage.getItem(key) === consent;
  } catch {
    // A write may throw or silently fail.
  }
  inPageChoice = saved ? undefined : consent;
  const carryDecline = !saved && consent === "declined";
  try {
    if (carryDecline) window.sessionStorage.setItem(key, "declined");
    else window.sessionStorage.removeItem(key);
  } catch {
    // The history fallback also works when both storage APIs are blocked.
  }
  if (carryDecline) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // The history entry takes precedence over a stale acceptance.
    }
  }
  try {
    if (carryDecline || window.history.state?.[key]) {
      const state = { ...window.history.state };
      if (carryDecline) state[key] = "declined";
      else delete state[key];
      window.history.replaceState(state, "");
    }
  } catch {
    // Never prevent the consent event or the script-unloading reload.
  }

  window.dispatchEvent(
    new CustomEvent<AnalyticsConsent>(ANALYTICS_CONSENT_EVENT, {
      detail: consent,
    })
  );
};

export const openCookiePreferences = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT));
  }
};

export const COOKIE_BANNER_SPACE_PROPERTY = "--cookie-banner-space";

export function cookieBannerSpacePx(height: number, gap = 16): string {
  return `${Math.max(0, Math.ceil(height + gap))}px`;
}

/** First-visit banners must not steal focus or jump the page. */
export function shouldFocusCookieBanner(
  openedBy: "first-visit" | "preferences",
): boolean {
  return openedBy === "preferences";
}
