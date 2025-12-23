import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeaders, getRequest as getRequestServer } from "@tanstack/react-start/server";

export const getRequest = createIsomorphicFn().server(() => getRequestServer()) as () => Request;

export const getHeaders = createIsomorphicFn().server(() => getRequestHeaders()) as () => Headers;

export { useServerFn as useAction } from "@tanstack/react-start";
