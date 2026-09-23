import type { ComboBoxVariant, PlacementInfo, MeasurementCache } from "./types";

/**
 * Calculates the base Y offset before placement adjustments.
 * Handles the complex logic for different variant combinations.
 */
function calculateBaseYOffset(
  variant: ComboBoxVariant,
  measurements: MeasurementCache
): { yOffset: number; skipListDistance: boolean } {
  const { searchable, multiple, singleLine } = variant;
  const {
    searchableListDistance,
    listDistance,
    singleSelectPadding,
    multiSelectPadding,
    diffControlInputContainer,
  } = measurements;

  const isMultiNonSingleLine = multiple && !singleLine;
  const actualPadding = isMultiNonSingleLine
    ? multiSelectPadding
    : singleSelectPadding;

  // Initial yOffset based on searchable variant
  let yOffset = searchable
    ? actualPadding + searchableListDistance
    : searchableListDistance;

  let skipListDistance = false;

  // Multi-select non-singleLine specific adjustments
  if (isMultiNonSingleLine) {
    const paddingDiff = singleSelectPadding - multiSelectPadding;

    if (searchable) {
      // For searchable, initial yOffset uses multiSelectPadding which is smaller.
      // Add paddingDiff to match single-select's offset.
      yOffset += paddingDiff;
    } else if (diffControlInputContainer > 0) {
      // Non-searchable multi-select: use listDistance + diffControlInputContainer
      // diffControlInputContainer accounts for the gap between control and input container
      yOffset = listDistance + diffControlInputContainer;
      skipListDistance = true; // Already included in calculation
    } else {
      // Fallback if refs not available
      yOffset += listDistance;
      skipListDistance = true;
    }
  }

  return { yOffset, skipListDistance };
}

/**
 * Applies placement-specific adjustments to Y offset.
 * Handles top vs bottom placement differences.
 */
function applyPlacementAdjustment(
  baseYOffset: number,
  skipListDistance: boolean,
  variant: ComboBoxVariant,
  placement: PlacementInfo,
  measurements: MeasurementCache,
  referenceHeight: number
): number {
  const { searchable, multiple, singleLine } = variant;
  const { listDistance, diffControlInputContainer, controlHeight } =
    measurements;
  const isMultiNonSingleLine = multiple && !singleLine;

  // For top placement with multi-select, compensate for the difference between
  // the reference element (input) and the control container height
  if (placement.isTop && isMultiNonSingleLine) {
    // The reference is smaller than the control, so we need to add the difference
    // to push the menu up enough to clear the control container
    return (
      controlHeight - referenceHeight + listDistance + diffControlInputContainer
    );
  }

  // Add listDistance for all variants except non-searchable multi-select
  // non-singleLine (which already includes listDistance in its calculation)
  if (!skipListDistance && (!isMultiNonSingleLine || searchable)) {
    return baseYOffset + listDistance;
  }

  return baseYOffset;
}

/**
 * Main entry point for Y offset calculation.
 * Combines base offset with placement adjustments.
 */
export function calculateYOffset(
  variant: ComboBoxVariant,
  placement: PlacementInfo,
  measurements: MeasurementCache,
  referenceHeight: number
): number {
  const { yOffset: baseYOffset, skipListDistance } = calculateBaseYOffset(
    variant,
    measurements
  );

  return applyPlacementAdjustment(
    baseYOffset,
    skipListDistance,
    variant,
    placement,
    measurements,
    referenceHeight
  );
}
