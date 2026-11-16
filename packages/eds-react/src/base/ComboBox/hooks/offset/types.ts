import type { RefObject } from "react";
import type { MiddlewareState } from "@floating-ui/react";

/**
 * Component variant configuration for offset calculations.
 */
export type ComboBoxVariant = {
  searchable: boolean;
  multiple: boolean;
  singleLine: boolean;
};

/**
 * Parsed placement information from floating-ui.
 */
export type PlacementInfo = {
  isTop: boolean;
  isStartOrEnd: boolean;
};

/**
 * Cached DOM measurements to avoid repeated queries.
 */
export type MeasurementCache = {
  // Theme-based values
  searchableListDistance: number;
  listDistance: number;
  inputContainerPadding: number;
  dimension3: number;
  fieldPadding: number;
  menuLeftAdjustment: number;

  // Derived padding values
  singleSelectPadding: number;
  multiSelectPadding: number;

  // DOM measurements
  controlHeight: number;
  diffControlInputContainer: number;
  startAdornmentWidth: number;
  startAdornmentPaddingEnd: number;
  endAdornmentContainerWidth: number;
};

/**
 * References needed for DOM measurements.
 */
export type MeasurementRefs = {
  controlRef: RefObject<HTMLDivElement | null>;
  inputContainerRef: RefObject<HTMLDivElement | null>;
  startAdornmentRef: RefObject<SVGSVGElement | null>;
  indicatorsContainerRef: RefObject<HTMLDivElement | null>;
};

/**
 * Function type for getting computed CSS variable values.
 */
export type ThemeValueGetter = (themeVar: string) => number;

/**
 * Result of offset calculations for floating-ui.
 */
export type OffsetResult = {
  mainAxis: number;
  crossAxis?: number;
  alignmentAxis: number;
};

/**
 * Size options matching BaseComboBoxProps.
 */
export type ComponentSize = "sm" | "md" | "lg";

/**
 * Configuration for creating the offset middleware.
 */
export type OffsetMiddlewareConfig = {
  refs: MeasurementRefs;
  getThemeVarValue: ThemeValueGetter;
  size: ComponentSize;
  variant: ComboBoxVariant;
  borderWidth: number;
  onPlacementChange: (placement: MiddlewareState["placement"]) => void;
};
