import { offset } from "@floating-ui/react";
import { calculateYOffset } from "./calculateYOffset";
import { calculateXOffset } from "./calculateXOffset";
import { collectMeasurements } from "./measurements";
import type {
  OffsetMiddlewareConfig,
  PlacementInfo,
  OffsetResult,
} from "./types";

/**
 * Creates the offset middleware for floating-ui with all ComboBox/Select
 * positioning logic encapsulated.
 *
 * This middleware handles:
 * - Vertical (Y) offset based on variant, density, and placement
 * - Horizontal (X) offset based on placement type and adornments
 * - High-density vs low-density adjustments
 * - Multi-select vs single-select differences
 *
 * @param config - Configuration for the middleware
 * @param dependencies - React dependencies array for floating-ui
 */
export function createOffsetMiddleware(
  config: OffsetMiddlewareConfig,
  dependencies: unknown[]
) {
  const {
    refs,
    getThemeVarValue,
    size,
    variant,
    borderWidth,
    onPlacementChange,
  } = config;

  return offset(state => {
    const { rects, placement: currentPlacement } = state;

    // Notify parent of placement changes
    onPlacementChange(currentPlacement);

    // Collect all measurements once per calculation
    const measurements = collectMeasurements(
      refs,
      getThemeVarValue,
      size,
      borderWidth
    );

    // Parse placement information
    const placementInfo: PlacementInfo = {
      isTop: currentPlacement.startsWith("top"),
      isStartOrEnd: currentPlacement.includes("-"),
    };

    // Calculate offsets
    const yOffset = calculateYOffset(
      variant,
      placementInfo,
      measurements,
      rects.reference.height
    );

    const xOffset = calculateXOffset(placementInfo, measurements);

    // Build result with appropriate axis based on placement
    const result: OffsetResult = {
      mainAxis: yOffset,
      alignmentAxis: xOffset,
    };

    // For centered placements, use crossAxis; for aligned placements, use alignmentAxis
    if (placementInfo.isStartOrEnd) {
      result.alignmentAxis = xOffset;
    } else {
      result.crossAxis = xOffset;
    }

    return result;
  }, dependencies);
}
