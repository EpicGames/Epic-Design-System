import type { Option } from "../ComboBox.types";

/**
 * Formats an array of selected options as a comma-separated string.
 * Used in singleLine multi-select mode for display text.
 */
const formatDisplayText = <Value extends number | string>(
  values: Option<Value>[]
): string => values.map(({ label }) => label).join(", ");

export default formatDisplayText;
