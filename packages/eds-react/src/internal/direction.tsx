"use client";

import React from "react";
import { useDirection as useRadixDirection } from "@radix-ui/react-direction";

/** Reading direction. */
export type Direction = "ltr" | "rtl";

/**
 * EDS-owned reading-direction context. `EDSProvider` sets it from its `dir`
 * prop, next to Radix `DirectionProvider`, which stable components still read
 * through `internal/useDirection`.
 * @internal
 */
export const EDSDirectionContext = React.createContext<Direction | undefined>(
  undefined
);

/** @internal */
export const EDSDirectionProvider = ({
  dir,
  children,
}: {
  dir: Direction;
  children: React.ReactNode;
}) => (
  <EDSDirectionContext.Provider value={dir}>
    {children}
  </EDSDirectionContext.Provider>
);

/**
 * Reading direction from the nearest EDS direction context. Pass `localDir` to
 * override it for one component. Without either, it falls back to the Radix
 * `DirectionProvider` direction, which is `"ltr"` when none is set.
 *
 * The Radix fallback is kept for backward compatibility with apps that set
 * direction through Radix `DirectionProvider` alone. It will be removed in the
 * next major release, leaving `EDSProvider dir` as the only source.
 * @internal
 */
export function useEDSDirection(localDir?: Direction): Direction {
  const globalDir = React.useContext(EDSDirectionContext);
  const radixDir = useRadixDirection();
  return localDir ?? globalDir ?? radixDir;
}
