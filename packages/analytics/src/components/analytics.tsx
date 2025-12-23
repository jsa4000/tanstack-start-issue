import { useEffect } from "react";
import { initializeAnalytics, resetAnalytics } from "../lib/analytics";
import { initializeEventListeners, removeEventListeners } from "../lib/listeners";

type AnalyticsProps = {
  debug?: boolean;
  listenersEnabled?: boolean;
};

export function Analytics({ debug = false, listenersEnabled = true }: AnalyticsProps) {
  useEffect(() => {
    initializeAnalytics({ debug });
    if (listenersEnabled) initializeEventListeners();
    return () => {
      if (listenersEnabled) removeEventListeners();
      resetAnalytics();
    };
  }, [debug, listenersEnabled]);

  return null;
}
