/**
 * @jest-environment node
 */
import { isServer } from "./isServer";

describe("isServer", () => {
  it("returns `true` on the server-side", () => {
    // The `node` environment has no `window`, mirroring SSR. (Under Jest 30 the
    // jsdom `window` is a non-configurable getter, so it can no longer be
    // redefined to `undefined` to emulate the server — hence the `node` env.)
    expect(isServer()).toBe(true);
  });

  it("returns `false` on the client-side", () => {
    Object.defineProperty(globalThis, "window", {
      value: {},
      configurable: true,
      writable: true,
    });

    expect(isServer()).toBe(false);

    delete (globalThis as { window?: unknown }).window;
  });
});
