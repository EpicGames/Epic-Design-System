import { themeVars } from "../../../../theme";
import { fieldPaddings, inputContainerPaddings } from "../../1-ComboBox.css";
import type {
  MeasurementCache,
  MeasurementRefs,
  ThemeValueGetter,
  ComponentSize,
} from "./types";

/**
 * Collects all DOM and theme measurements needed for offset calculations.
 * Caches values to avoid repeated DOM queries within a single render cycle.
 */
export function collectMeasurements(
  refs: MeasurementRefs,
  getThemeVarValue: ThemeValueGetter,
  size: ComponentSize,
  borderWidth: number
): MeasurementCache {
  const {
    controlRef,
    inputContainerRef,
    startAdornmentRef,
    indicatorsContainerRef,
  } = refs;

  // Theme-based measurements
  const searchableListDistance = getThemeVarValue(
    themeVars.input.dev.searchableListDistance
  );
  const listDistance = getThemeVarValue(themeVars.input.gap.px.vertical);
  const inputContainerPadding = getThemeVarValue(
    inputContainerPaddings[size].var
  );
  const dimension3 = getThemeVarValue(themeVars.size.dimension.px[3]);
  const fieldPadding = getThemeVarValue(fieldPaddings[size].var);
  const menuLeftAdjustment = getThemeVarValue(
    themeVars.input.dev.menuLeftAdjustment[size]
  );

  // Derived padding values
  const singleSelectPadding = inputContainerPadding - borderWidth;
  const multiSelectPadding = dimension3;

  // DOM measurements (with null checks)
  const controlRect = controlRef.current?.getBoundingClientRect();
  const inputContainerRect = inputContainerRef.current?.getBoundingClientRect();
  const startAdornmentRect = startAdornmentRef.current?.getBoundingClientRect();
  const indicatorsRect =
    indicatorsContainerRef.current?.getBoundingClientRect();

  // Calculate diffControlValue (distance from control bottom to value container bottom)
  const diffControlInputContainer =
    controlRect && inputContainerRect
      ? controlRect.bottom - inputContainerRect.bottom
      : 0;

  // Get start adornment padding
  let startAdornmentPaddingEnd = 0;
  if (startAdornmentRef.current) {
    const computedStyle = getComputedStyle(startAdornmentRef.current);
    startAdornmentPaddingEnd = parseInt(computedStyle.paddingInlineEnd || "0");
  }

  return {
    // Theme-based values
    searchableListDistance,
    listDistance,
    inputContainerPadding,
    dimension3,
    fieldPadding,
    menuLeftAdjustment,

    // Derived padding values
    singleSelectPadding,
    multiSelectPadding,

    // DOM measurements
    controlHeight: controlRect?.height ?? 0,
    diffControlInputContainer,
    startAdornmentWidth: startAdornmentRect?.width ?? 0,
    startAdornmentPaddingEnd,
    endAdornmentContainerWidth: indicatorsRect?.width ?? 0,
  };
}
