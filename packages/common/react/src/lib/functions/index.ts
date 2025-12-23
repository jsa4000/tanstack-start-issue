import { createIsomorphicFn } from "@tanstack/react-start";
import { getClientFunctionName, getServerFunctionName } from "./parameters";

export {
  createIsomorphicFn,
  createMiddleware,
  // createServerFn, // This must be imported from "@tanstack/react-start"
} from "@tanstack/react-start";

// TODO: createServerFn must be imported from "@tanstack/react-start" since it performs necessary compilation
// https://tanstack.com/start/latest/docs/framework/react/guide/server-functions
// Note: Server functions use a compilation process that extracts server code from client bundles
// while maintaining seamless calling patterns. On the client, calls become fetch requests to the server.

export const getFunctionName = createIsomorphicFn()
  .server((functionId: string) => getServerFunctionName(functionId))
  .client((functionId: string) => getClientFunctionName(functionId));
