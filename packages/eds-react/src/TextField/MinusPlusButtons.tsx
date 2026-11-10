"use client";

import React from "react";
import MinusIcon from "@epicgames/eds-react/icons/MinusIcon";
import PlusIcon from "@epicgames/eds-react/icons/PlusIcon";
import { Stack } from "../Stack";
import { Divider } from "../Divider";
import { IconButton } from "../IconButton";
import { stringToNumberOrNull } from "../internal/stringToNumberOrNull";
import { textFieldOwnClasses } from "./textFieldConstruction";

export const MinusPlusButtons: React.FC<{
  onChange: (direction: "minus" | "plus") => void;
  inputProps: React.ComponentPropsWithRef<"input">;
  readOnly?: boolean;
  disabled?: boolean;
  value: string | number | null;
}> = ({ onChange, inputProps, value, readOnly, disabled }) => {
  const valueAsNumber = stringToNumberOrNull(value);
  const minAsNumber =
    inputProps && inputProps.min !== undefined
      ? stringToNumberOrNull(inputProps.min)
      : null;
  const plusAsNumber =
    inputProps && inputProps.max !== undefined
      ? stringToNumberOrNull(inputProps.max)
      : null;
  const minusDisabled =
    valueAsNumber !== null &&
    minAsNumber !== null &&
    minAsNumber >= valueAsNumber;
  const plusDisabled =
    valueAsNumber !== null &&
    plusAsNumber !== null &&
    plusAsNumber <= valueAsNumber;
  return (
    <Stack
      direction="row"
      gap={6}
      noWrap
      className={textFieldOwnClasses.minusPlusContainer({
        readOnly: !!readOnly,
      })}
    >
      <IconButton
        disabled={disabled || minusDisabled}
        size="sm"
        aria-hidden
        variant="ghost"
        tabIndex={-1}
        type="button"
        onClick={() => onChange("minus")}
        round
        data-testid="textfield-minus"
        icon={<MinusIcon />}
      />
      <Divider variant="highEmphasis" vertical />
      <IconButton
        disabled={disabled || plusDisabled}
        size="sm"
        aria-hidden
        variant="ghost"
        tabIndex={-1}
        type="button"
        onClick={() => onChange("plus")}
        round
        data-testid="textfield-plus"
        icon={<PlusIcon />}
      />
    </Stack>
  );
};

export default MinusPlusButtons;
