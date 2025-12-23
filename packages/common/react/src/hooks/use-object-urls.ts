import { useEffect, useRef } from "react";

export function useObjectUrls() {
  const urlsRef = useRef<Map<string, string>>(new Map());

  const createUrl = (id: string, file: File): string => {
    const url = URL.createObjectURL(file);
    urlsRef.current.set(id, url);
    return url;
  };

  const revokeUrl = (id: string): void => {
    const url = urlsRef.current.get(id);
    if (url) {
      URL.revokeObjectURL(url);
      urlsRef.current.delete(id);
    }
  };

  const revokeAll = (): void => {
    for (const url of urlsRef.current.values()) {
      URL.revokeObjectURL(url);
    }
    urlsRef.current.clear();
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: --
  useEffect(() => () => revokeAll(), []);

  return { createUrl, revokeUrl, revokeAll };
}
