import type { Option } from "../ComboBox.types";
import findMatchingOptions from "./findMatchingOptions";
import formatDisplayText from "./formatDisplayText";

/**
 * Resolves the selection a singleLine multi-select input's text represents.
 *
 * Text that is still the unedited display text of the current selection, the
 * current labels joined by `formatDisplayText`, optionally followed by a comma
 * and more text, keeps the current selection as-is; only what follows that
 * comma is parsed for additions. Re-parsing the display text itself is lossy
 * (labels with surrounding whitespace or commas, or labels shared by several
 * options, do not survive the round trip), so it is never re-derived.
 *
 * Any other text is parsed in full: comma-separated segments are matched to
 * option labels, preferring options that are already selected when labels
 * collide. Disabled options are never added by typing their label, and
 * disabled selections are always kept.
 *
 * @returns The next selection, or `null` when it is unchanged.
 */
const resolveSingleLineSelection = <Value extends number | string>(
  text: string,
  options: Option<Value>[],
  currentValues: Option<Value>[]
): Option<Value>[] | null => {
  const currentKeys = new Set(currentValues.map(o => o.value));

  if (currentValues.length > 0) {
    const displayText = formatDisplayText(currentValues);
    if (text === displayText || text.startsWith(`${displayText},`)) {
      const remainder = text.slice(displayText.length + 1);
      const added = findMatchingOptions(
        remainder,
        options.filter(o => !o.disabled && !currentKeys.has(o.value))
      );
      return added.length > 0 ? [...currentValues, ...added] : null;
    }
  }

  const candidates = [
    ...options.filter(o => currentKeys.has(o.value)),
    ...options.filter(o => !currentKeys.has(o.value)),
  ];
  const matched = findMatchingOptions(text, candidates);
  // Don't allow selecting disabled options by typing their label,
  // only keep disabled matches that were already selected.
  const filtered = matched.filter(o => !o.disabled || currentKeys.has(o.value));
  const disabledSelections = currentValues.filter(o => o.disabled);
  const filteredKeys = new Set(filtered.map(o => o.value));
  const combined = [
    ...disabledSelections.filter(o => !filteredKeys.has(o.value)),
    ...filtered,
  ];
  const combinedKeys = new Set(combined.map(o => o.value));
  const unchanged =
    combinedKeys.size === currentKeys.size &&
    [...combinedKeys].every(k => currentKeys.has(k));
  return unchanged ? null : combined;
};

export default resolveSingleLineSelection;
