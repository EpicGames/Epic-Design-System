import type {
  ComboBoxDivider,
  ComboBoxFreeSoloAddOption,
  ComboBoxSelectAllOption,
  Option,
} from "../ComboBox.types";

/**
 * Checks whether a free-solo input value duplicates an existing option or
 * an already-selected value (case-insensitive, trimmed).
 */
const isFreeSoloDuplicate = <Value extends number | string>(
  inputValue: string,
  options: readonly (
    | Option<Value>
    | ComboBoxDivider
    | ComboBoxSelectAllOption
    | ComboBoxFreeSoloAddOption
  )[],
  value: Option<Value> | readonly Option<Value>[] | null | undefined,
  multiple: boolean
): boolean => {
  const lowerInput = inputValue.trim().toLowerCase();
  if (!lowerInput) return true;

  const matchInOptions = options.some(
    (o: Record<string, unknown>) =>
      "value" in o &&
      typeof o.label === "string" &&
      o.label.toLowerCase() === lowerInput
  );
  if (matchInOptions) return true;

  if (multiple && Array.isArray(value)) {
    return (value as Option<Value>[]).some(
      v => v.label.toLowerCase() === lowerInput
    );
  }
  if (!multiple && value && !Array.isArray(value)) {
    return (value as Option<Value>).label.toLowerCase() === lowerInput;
  }
  return false;
};

export default isFreeSoloDuplicate;
