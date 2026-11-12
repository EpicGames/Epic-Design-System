import type { PlacementInfo, MeasurementCache } from "./types";

/**
 * Calculates X offset for start/end placements (e.g., bottom-start).
 * These placements align the menu edge with the control edge.
 */
function calculateStartEndXOffset(measurements: MeasurementCache): number {
  const {
    fieldPadding,
    startAdornmentWidth,
    startAdornmentPaddingEnd,
    menuLeftAdjustment,
  } = measurements;

  let xOffset = -fieldPadding;

  if (startAdornmentWidth > 0) {
    // SVG bbox + half padding (visual center of the gap) - menuLeftAdjustment
    const adjustedAdornmentWidth =
      startAdornmentWidth + startAdornmentPaddingEnd / 2 - menuLeftAdjustment;
    xOffset -= adjustedAdornmentWidth;
  }

  return xOffset;
}

/**
 * Calculates X offset for centered placements (e.g., bottom, top).
 * These placements center the menu relative to the control.
 */
function calculateCenteredXOffset(measurements: MeasurementCache): number {
  const {
    fieldPadding,
    startAdornmentWidth,
    endAdornmentContainerWidth,
    menuLeftAdjustment,
  } = measurements;

  // Start with half the field padding
  let xOffset = fieldPadding / 2;

  // Average adjustment for start and end adornments
  const adornmentAdjustment =
    (-startAdornmentWidth + endAdornmentContainerWidth) / 2;

  xOffset += adornmentAdjustment;
  xOffset += menuLeftAdjustment;

  return xOffset;
}

/**
 * Main entry point for X offset calculation.
 * Routes to appropriate calculation based on placement type.
 */
export function calculateXOffset(
  placement: PlacementInfo,
  measurements: MeasurementCache
): number {
  return placement.isStartOrEnd
    ? calculateStartEndXOffset(measurements)
    : calculateCenteredXOffset(measurements);
}
