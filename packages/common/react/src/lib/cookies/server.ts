import { deleteCookie, getCookie as getCookieServer, setCookie as setCookieServer } from "@tanstack/react-start/server";
import type { CookieAttributes } from "./types";

export function getCookie(name: string): string | undefined {
  return getCookieServer(name);
}

export function setCookie(name: string, value: string, options?: CookieAttributes) {
  setCookieServer(name, value, {
    ...options,
  });
}

export function removeCookie(name: string, options?: CookieAttributes) {
  deleteCookie(name, options);
}
