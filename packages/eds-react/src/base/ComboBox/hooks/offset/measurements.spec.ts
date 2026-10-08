import { themeVars } from "../../../../theme";
import { fieldPaddings, inputContainerPaddings } from "../../1-ComboBox.css";
import { collectMeasurements } from "./measurements";
import type { MeasurementRefs, ThemeValueGetter } from "./types";

function createMockRefs(
  overrides: Partial<{
    controlRect: DOMRect | null;
    inputContainerRect: DOMRect | null;
    startAdornmentRect: DOMRect | null;
    indicatorsRect: DOMRect | null;
    startAdornmentPaddingEnd: string;
  }> = {}
): MeasurementRefs {
  const controlEl = overrides.controlRect
    ? ({
        getBoundingClientRect: () => overrides.controlRect!,
      } as unknown as HTMLDivElement)
    : null;

  const inputContainerEl = overrides.inputContainerRect
    ? ({
        getBoundingClientRect: () => overrides.inputContainerRect!,
      } as unknown as HTMLDivElement)
    : null;

  const startAdornmentEl =
    overrides.startAdornmentRect !== undefined
      ? overrides.startAdornmentRect !== null
        ? ({
            getBoundingClientRect: () => overrides.startAdornmentRect!,
          } as unknown as SVGSVGElement)
        : null
      : null;

  // Mock getComputedStyle for startAdornment
  if (startAdornmentEl) {
    (
      jest.spyOn(window, "getComputedStyle") as jest.SpyInstance
    ).mockReturnValue({
      paddingInlineEnd: overrides.startAdornmentPaddingEnd ?? "0",
    });
  }

  const indicatorsEl = overrides.indicatorsRect
    ? ({
        getBoundingClientRect: () => overrides.indicatorsRect!,
      } as unknown as HTMLDivElement)
    : null;

  return {
    controlRef: { current: controlEl },
    inputContainerRef: { current: inputContainerEl },
    startAdornmentRef: { current: startAdornmentEl },
    indicatorsContainerRef: { current: indicatorsEl },
  };
}

function createMockThemeGetter(
  size: "lg" | "md" | "sm" = "md"
): ThemeValueGetter {
  // Bind each theme variable to a specific numeric value by name, not by
  // call order. If the implementation reorders its `getThemeVarValue`
  // calls, each variable still resolves to the same expected value.
  const map = new Map<string, number>([
    [themeVars.input.dev.searchableListDistance, 4],
    [themeVars.input.gap.px.vertical, 8],
    [inputContainerPaddings[size].var, 12],
    [themeVars.size.dimension.px[3], 6],
    [fieldPaddings[size].var, 10],
    [themeVars.input.dev.menuLeftAdjustment[size], 2],
  ]);
  return (themeVar: string) => map.get(themeVar) ?? 0;
}

describe("collectMeasurements", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("returns measurements with all refs available", () => {
    const refs = createMockRefs({
      controlRect: {
        bottom: 100,
        height: 40,
      } as DOMRect,
      inputContainerRect: {
        bottom: 96,
      } as DOMRect,
      startAdornmentRect: {
        width: 24,
      } as DOMRect,
      indicatorsRect: {
        width: 32,
      } as DOMRect,
      startAdornmentPaddingEnd: "8",
    });

    const result = collectMeasurements(refs, createMockThemeGetter(), "md", 1);

    expect(result.controlHeight).toBe(40);
    expect(result.diffControlInputContainer).toBe(4); // 100 - 96
    expect(result.startAdornmentWidth).toBe(24);
    expect(result.startAdornmentPaddingEnd).toBe(8);
    expect(result.endAdornmentContainerWidth).toBe(32);
    expect(result.singleSelectPadding).toBe(11); // inputContainerPadding - borderWidth = 12 - 1
    expect(result.multiSelectPadding).toBe(6); // dimension3
  });

  it("returns default values when refs are null", () => {
    const refs = createMockRefs();

    const result = collectMeasurements(refs, createMockThemeGetter(), "md", 1);

    expect(result.controlHeight).toBe(0);
    expect(result.diffControlInputContainer).toBe(0);
    expect(result.startAdornmentWidth).toBe(0);
    expect(result.startAdornmentPaddingEnd).toBe(0);
    expect(result.endAdornmentContainerWidth).toBe(0);
  });

  it("handles controlRef available but inputContainerRef null", () => {
    const refs = createMockRefs({
      controlRect: {
        bottom: 100,
        height: 40,
      } as DOMRect,
    });

    const result = collectMeasurements(refs, createMockThemeGetter(), "md", 1);

    expect(result.controlHeight).toBe(40);
    expect(result.diffControlInputContainer).toBe(0); // one of the rects is missing
  });
});
