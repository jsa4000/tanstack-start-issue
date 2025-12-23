import { useRef } from "react";

export function useSetRef<T>() {
  const setRef = useRef<Set<T>>(new Set());

  const add = (value: T): void => {
    setRef.current.add(value);
  };

  const remove = (value: T): void => {
    setRef.current.delete(value);
  };

  const has = (value: T): boolean => setRef.current.has(value);

  const clear = (): void => {
    setRef.current.clear();
  };

  const values = (): T[] => [...setRef.current.values()];

  const size = (): number => setRef.current.size;

  return { add, remove, has, clear, values, size };
}
