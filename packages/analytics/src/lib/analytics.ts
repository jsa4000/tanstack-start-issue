import { removeCookie } from "@repo/common-react";
import ReactGA from "react-ga4";
import type { Action, Category } from "../types";
import { env } from "./env";

export function sendEvent(category: Category, action: Action, label?: string, ...tags: object[]) {
  if (!isAnalyticsInitialized()) return;
  ReactGA.event(
    {
      category,
      action,
      label,
    },
    ...tags
  );
}

export function sendPageView(page: string, title?: string) {
  if (!isAnalyticsInitialized()) return;
  ReactGA.send({ hitType: "pageview", page, title });
}

export function initializeAnalytics(params: { cookieUpdate?: boolean; debug?: boolean }) {
  if (typeof window === "undefined") return;
  if (isAnalyticsInitialized()) return;

  const { cookieUpdate, debug } = params;

  ReactGA.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
    functionality_storage: "denied",
    personalization_storage: "denied",
    security_storage: "denied",
    //wait_for_update: 500,
  });

  //ReactGA.gtag("set", "ads_data_redaction", true);
  //ReactGA.gtag("set", "url_passthrough", true);

  ReactGA.initialize(env.VITE_GOOGLE_ANALYTICS_ID, {
    nonce: Date.now().toString(),
    gaOptions: {
      cookie_update: cookieUpdate,
      debug_mode: debug === false ? undefined : debug,
    },
    gtagOptions: {
      debug_mode: debug === false ? undefined : debug,
      // send_page_view: false,
    },
  });
}

export function resetAnalytics() {
  if (!isAnalyticsInitialized()) return;

  ReactGA.gtag("consent", "update", {
    security_storage: "denied",
  });

  ReactGA.reset();

  const analyticsScript = env.VITE_GOOGLE_ANALYTICS_ID;

  const existingScripts = document.body.querySelectorAll(`script[src*="${analyticsScript}"]`);
  for (const existingScript of existingScripts) {
    document.body.removeChild(existingScript);
  }

  // Also check in head
  const headScripts = document.head.querySelectorAll(`script[src*="${analyticsScript}"]`);
  for (const headScript of headScripts) {
    document.head.removeChild(headScript);
  }

  const cookieSession = env.VITE_GOOGLE_ANALYTICS_ID.replace("G-", "_ga_");
  ["_ga", cookieSession, "_gid", "_gat"].forEach((cookieName) => {
    removeCookie(cookieName);
  });
}

function isAnalyticsInitialized(): boolean {
  // Check if Google Analytics has been initialized (because cookies consent or any other reason)
  return typeof window !== "undefined" && ReactGA.isInitialized;
}
