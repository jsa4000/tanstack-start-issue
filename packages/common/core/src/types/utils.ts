export type Optional<T, K extends keyof T> = Omit<T, K> & { [P in K]?: T[P] };

// Wrap any object to see all the available keys
// type CustomObject: Prettify<BaseObject> = { .. }
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};
