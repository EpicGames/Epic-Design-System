import { calculateYOffset } from "./calculateYOffset";
import type { ComboBoxVariant, PlacementInfo, MeasurementCache } from "./types";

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

const bottomPlacement: PlacementInfo = { isTop: false, isStartOrEnd: false };
const topPlacement: PlacementInfo = { isTop: true, isStartOrEnd: false };

describe("calculateYOffset", () => {
  describe("single-select searchable", () => {
    const variant: ComboBoxVariant = {
      searchable: true,
      multiple: false,
      singleLine: false,
    };

    it("calculates offset for bottom placement", () => {
      const measurements = createMeasurements();
      const result = calculateYOffset(
        variant,
        bottomPlacement,
        measurements,
        36
      );
      // baseYOffset = singleSelectPadding + searchableListDistance = 10 + 4 = 14
      // + listDistance = 14 + 8 = 22
      expect(result).toBe(22);
    });
  });

  describe("single-select non-searchable", () => {
    const variant: ComboBoxVariant = {
      searchable: false,
      multiple: false,
      singleLine: false,
    };

    it("calculates offset for bottom placement", () => {
      const measurements = createMeasurements();
      const result = calculateYOffset(
        variant,
        bottomPlacement,
        measurements,
        36
      );
      // baseYOffset = searchableListDistance = 4
      // + listDistance = 4 + 8 = 12
      expect(result).toBe(12);
    });
  });

  describe("multi-select non-singleLine searchable", () => {
    const variant: ComboBoxVariant = {
      searchable: true,
      multiple: true,
      singleLine: false,
    };

    it("calculates offset for bottom placement", () => {
      const measurements = createMeasurements();
      const result = calculateYOffset(
        variant,
        bottomPlacement,
        measurements,
        36
      );
      // isMultiNonSingleLine = true
      // actualPadding = multiSelectPadding = 6
      // yOffset = 6 + 4 = 10
      // paddingDiff = 10 - 6 = 4
      // searchable: yOffset += paddingDiff = 10 + 4 = 14
      // + listDistance = 14 + 8 = 22
      expect(result).toBe(22);
    });

    it("calculates offset for top placement", () => {
      const measurements = createMeasurements();
      const result = calculateYOffset(variant, topPlacement, measurements, 36);
      // isTop && isMultiNonSingleLine:
      // controlHeight - referenceHeight + listDistance + diffControlInputContainer
      // = 40 - 36 + 8 + 4 = 16
      expect(result).toBe(16);
    });
  });

  describe("multi-select non-singleLine non-searchable with diffControlInputContainer > 0", () => {
    const variant: ComboBoxVariant = {
      searchable: false,
      multiple: true,
      singleLine: false,
    };

    it("uses listDistance + diffControlInputContainer for bottom placement", () => {
      const measurements = createMeasurements({
        diffControlInputContainer: 5,
      });
      const result = calculateYOffset(
        variant,
        bottomPlacement,
        measurements,
        36
      );
      // isMultiNonSingleLine = true, non-searchable
      // diffControlInputContainer > 0: yOffset = listDistance + diffControlInputContainer = 8 + 5 = 13
      // skipListDistance = true
      // !skipListDistance is false => return baseYOffset = 13
      expect(result).toBe(13);
    });
  });

  describe("multi-select non-singleLine non-searchable with diffControlInputContainer = 0", () => {
    const variant: ComboBoxVariant = {
      searchable: false,
      multiple: true,
      singleLine: false,
    };

    it("falls back to yOffset + listDistance for bottom placement", () => {
      const measurements = createMeasurements({
        diffControlInputContainer: 0,
      });
      const result = calculateYOffset(
        variant,
        bottomPlacement,
        measurements,
        36
      );
      // isMultiNonSingleLine = true, non-searchable
      // diffControlInputContainer = 0: fallback yOffset = searchableListDistance + listDistance = 4 + 8 = 12
      // skipListDistance = true
      // return baseYOffset = 12
      expect(result).toBe(12);
    });
  });

  describe("multi-select singleLine (treated as single-select path)", () => {
    const variant: ComboBoxVariant = {
      searchable: false,
      multiple: true,
      singleLine: true,
    };

    it("calculates offset like single-select for bottom placement", () => {
      const measurements = createMeasurements();
      const result = calculateYOffset(
        variant,
        bottomPlacement,
        measurements,
        36
      );
      // isMultiNonSingleLine = false (singleLine is true)
      // actualPadding = singleSelectPadding = 10
      // yOffset = searchableListDistance = 4 (not searchable)
      // + listDistance = 4 + 8 = 12
      expect(result).toBe(12);
    });
  });
});
