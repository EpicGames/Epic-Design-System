import type { Option } from "../ComboBox.types";

/**
 * Parses a comma-separated string and returns Option objects that match available options.
 * Used in singleLine multi-select mode to support two-way binding between the input text and selections.
 * Matching is case-insensitive and ignores surrounding whitespace on both the
 * segment and the option label. When several options share a label, each
 * segment resolves to the first one (in `options` order) not already matched.
 */
const findMatchingOptions = <Value extends number | string>(
  inputText: string,
  options: Option<Value>[]
): Option<Value>[] => {
  if (!inputText) return [];

  const segments = inputText
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);
  const matched: Option<Value>[] = [];
  const seen = new Set<Value>();

  for (const segment of segments) {
    const needle = segment.toLowerCase();
    const match = options.find(
      o => !seen.has(o.value) && o.label.trim().toLowerCase() === needle
    );
    if (match) {
      matched.push(match);
      seen.add(match.value);
    }
  }

  return matched;
};

export default findMatchingOptions;
