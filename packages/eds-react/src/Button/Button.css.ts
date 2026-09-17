import { generateIdentifier } from "@vanilla-extract/css";
import type * as variants from "./variants";

/** Utility className for other components to target `Button` */
export const buttonClass = generateIdentifier("buttonClass");

export type Variant = keyof typeof variants;
