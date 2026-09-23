import type React from "react";
import { stringToNumberOrNull } from "./stringToNumberOrNull";

type ModifyNumberProps<
  ValueAsNumber extends boolean = false,
  ElementType extends React.ElementType = "input",
> = {
  stringValue: string;
  direction: "minus" | "plus";
  inputProps: Partial<React.ComponentPropsWithoutRef<ElementType>>;
  valueAsNumber?: ValueAsNumber;
  onChange: (
    value: ValueAsNumber extends true ? number | null : string,
    event?: React.ChangeEvent<HTMLInputElement>
  ) => void;
};

export const modifyNumber: <ValueAsNumber extends boolean = false>(
  props: ModifyNumberProps<ValueAsNumber>
) => void = function modifyNumber<ValueAsNumber extends boolean = false>({
  stringValue,
  direction,
  inputProps = {},
  valueAsNumber,
  onChange,
}: ModifyNumberProps<ValueAsNumber>) {
  const typeCastOnChangeValue = (value: string | number | null) =>
    value as ValueAsNumber extends true ? number | null : string;
  const { min, max, step: stepProp } = inputProps;
  let numberValue: number = stringToNumberOrNull(stringValue) || 0;
  const step = stepProp !== undefined ? stringToNumberOrNull(stepProp) : 1;
  if (direction === "plus") {
    numberValue += step || 1;
    if (max !== undefined) {
      numberValue = Math.min(stringToNumberOrNull(max) || 0, numberValue);
    }
    if (min !== undefined) {
      numberValue = Math.max(stringToNumberOrNull(min) || 0, numberValue);
    }
    if (valueAsNumber) {
      onChange(typeCastOnChangeValue(numberValue));
    } else {
      onChange(typeCastOnChangeValue(`${numberValue}`));
    }
  } else {
    numberValue -= step || 1;
    if (max !== undefined) {
      numberValue = Math.min(stringToNumberOrNull(max) || 0, numberValue);
    }
    if (min !== undefined) {
      numberValue = Math.max(stringToNumberOrNull(min) || 0, numberValue);
    }
    if (valueAsNumber) {
      onChange(typeCastOnChangeValue(numberValue));
    } else {
      onChange(typeCastOnChangeValue(`${numberValue}`));
    }
  }
};
