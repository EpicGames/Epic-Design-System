import type { Option } from "../ComboBox.types";

// Checks if the given option is currently selected or not.
const isSelected = (
  option: Option<number | string>,
  value: Option<number | string> | Option<number | string>[] | null
) => {
  if (value) {
    if (Array.isArray(value)) {
      return value.find(v => v.value === option.value) ? true : false;
    } else {
      return value.value === option.value;
    }
  }
  return false;
};

export default isSelected;
