import { calculateXOffset } from "./calculateXOffset";
import type { PlacementInfo, MeasurementCache } from "./types";

function createMeasurements(
  overrides: Partial<MeasurementCache> = {}
): MeasurementCache {
  return {
    searchableListDistance: 4,
    listDistance: 8,
    inputContainerPadding: 12,
    dimension3: 6,
    fieldPadding: 10,
    menuLeftAdjustment: 2,
    singleSelectPadding: 10,
    multiSelectPadding: 6,
    controlHeight: 40,
    diffControlInputContainer: 4,
    startAdornmentWidth: 0,
    startAdornmentPaddingEnd: 0,
    endAdornmentContainerWidth: 0,
    ...overrides,
  };
}

describe("calculateXOffset", () => {
  describe("start/end placements", () => {
    const placement: PlacementInfo = { isTop: false, isStartOrEnd: true };

    it("returns negative field padding when no start adornment", () => {
      const measurements = createMeasurements({ fieldPadding: 10 });
      const result = calculateXOffset(placement, measurements);
      expect(result).toBe(-10);
    });

    it("adjusts for start adornment when present", () => {
      const measurements = createMeasurements({
        fieldPadding: 10,
        startAdornmentWidth: 24,
        startAdornmentPaddingEnd: 8,
        menuLeftAdjustment: 2,
      });
      const result = calculateXOffset(placement, measurements);
      // xOffset = -10 - (24 + 8/2 - 2) = -10 - 26 = -36
      expect(result).toBe(-36);
    });
  });

  describe("centered placements", () => {
    const placement: PlacementInfo = { isTop: false, isStartOrEnd: false };

    it("returns half field padding plus adjustments when no adornments", () => {
      const measurements = createMeasurements({
        fieldPadding: 10,
        startAdornmentWidth: 0,
        endAdornmentContainerWidth: 0,
        menuLeftAdjustment: 2,
      });
      const result = calculateXOffset(placement, measurements);
      // xOffset = 10/2 + (0 + 0)/2 + 2 = 5 + 0 + 2 = 7
      expect(result).toBe(7);
    });

    it("adjusts for start and end adornments", () => {
      const measurements = createMeasurements({
        fieldPadding: 10,
        startAdornmentWidth: 24,
        endAdornmentContainerWidth: 32,
        menuLeftAdjustment: 2,
      });
      const result = calculateXOffset(placement, measurements);
      // xOffset = 10/2 + (-24 + 32)/2 + 2 = 5 + 4 + 2 = 11
      expect(result).toBe(11);
    });
  });
});
