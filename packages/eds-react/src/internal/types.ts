export type Prettify<T, Nested = false> = {
  [K in keyof T]: Nested extends false
    ? T[K]
    : // eslint-disable-next-line @typescript-eslint/no-explicit-any
      T[K] extends (...args: any[]) => any
      ? T[K]
      : Prettify<T[K]>;
} & {};

export type ValueOf<T extends object> = T[keyof T];
