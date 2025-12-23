import { createIsomorphicFn } from "@tanstack/react-start";
import {
  getCookie as getCookieClient,
  removeCookie as removeCookieClient,
  setCookie as setCookieClient,
} from "./client";
import {
  getCookie as getCookieServer,
  removeCookie as removeCookieServer,
  setCookie as setCookieServer,
} from "./server";
import type { CookieAttributes } from "./types";

export const getCookie = createIsomorphicFn()
  .server((name: string) => getCookieServer(name))
  .client((name: string) => getCookieClient(name));

export const setCookie = createIsomorphicFn()
  .server((name: string, value: string, options?: CookieAttributes) => setCookieServer(name, value, options))
  .client((name: string, value: string, options?: CookieAttributes) => setCookieClient(name, value, options));

export const removeCookie = createIsomorphicFn()
  .server((name: string, options?: CookieAttributes) => removeCookieServer(name, options))
  .client((name: string, options?: CookieAttributes) => removeCookieClient(name, options));
