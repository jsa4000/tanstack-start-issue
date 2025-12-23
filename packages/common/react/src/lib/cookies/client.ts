import Cookies from "js-cookie";
import type { CookieAttributes } from "./types";

// Use cookies instead of localStorage to persist the user's consent and to be accessible from the server
// NOTE: When deleting a cookie you must pass the exact same path, domain, secure and sameSite
// attributes that were used to set the cookie

export function getCookie(name: string): string | undefined {
  if (typeof window === "undefined") return;
  return Cookies.get(name);
}

export function setCookie(name: string, value: string, options?: CookieAttributes): string | undefined {
  if (typeof window === "undefined") return;
  return Cookies.set(name, value, mapCookieOptions(options));
}

export function removeCookie(name: string, options?: CookieAttributes) {
  if (typeof window === "undefined") return;
  Cookies.remove(name, mapCookieOptions(options));
}

function mapCookieOptions(options?: CookieAttributes): Cookies.CookieAttributes {
  return {
    ...options,
    sameSite: options?.sameSite as Cookies.CookieAttributes["sameSite"],
  };
}
