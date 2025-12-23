import { useEffect, useRef } from "react";

export function useAbortControllers() {
  const controllersRef = useRef<Map<string, AbortController>>(new Map());

  const create = (id: string): AbortController => {
    const controller = new AbortController();
    controllersRef.current.set(id, controller);
    return controller;
  };

  const abort = (id: string): void => {
    const controller = controllersRef.current.get(id);
    if (controller) {
      controller.abort();
      controllersRef.current.delete(id);
    }
  };

  const abortAll = (): void => {
    for (const controller of controllersRef.current.values()) {
      controller.abort();
    }
    controllersRef.current.clear();
  };

  const remove = (id: string): void => {
    controllersRef.current.delete(id);
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: --
  useEffect(() => () => abortAll(), []);

  return { create, abort, abortAll, remove };
}
