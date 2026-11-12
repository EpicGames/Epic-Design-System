"use client";

import React from "react";
import { cx } from "classix";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import { type Props } from "../internal/htmlProps";
import { Stack } from "../Stack";
import { themeVars } from "../theme/themeVars.css";
import * as styles from "./NumberStepperInput.css";
import type { NumberStepperProps } from "./NumberStepper";

export type NumberStepperInputProps = Props<
  "div",
  {
    /** Props for the `<input>`. */
    inputProps: Partial<React.ComponentPropsWithoutRef<"input">>;
    /** Size variant. */
    size?: NumberStepperProps["size"];
  }
>;

export const NumberStepperInput = React.forwardRef<
  HTMLDivElement,
  NumberStepperInputProps
>(function NumberStepperInput(
  props: NumberStepperInputProps,
  ref: typeof props.ref
) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const { children, className, onClick, inputProps, size, ...rootProps } =
    props;
  const [inputWidth, setInputWidth] = React.useState<number>(0);
  const hasError = inputProps["aria-invalid"] && !inputProps.disabled;
  const { value } = inputProps;

  const measureInput = React.useCallback(
    (e?: React.FormEvent<HTMLInputElement>) => {
      if (!inputRef.current) return;
      let inputValue = inputRef.current.value || inputRef.current.placeholder;
      if (
        e &&
        e.currentTarget.value === "" &&
        e.currentTarget.validity.badInput
      ) {
        inputValue = "-"; // This character is never in the value of number field event but it's possible to write it.
      }
      // Create a hidden span to measure text width
      const hiddenSpan = document.createElement("span");
      hiddenSpan.style.visibility = "hidden";
      hiddenSpan.style.position = "absolute";
      hiddenSpan.style.fontSize = getComputedStyle(inputRef.current).fontSize;
      hiddenSpan.style.letterSpacing = getComputedStyle(
        inputRef.current
      ).letterSpacing;
      hiddenSpan.style.fontFamily = getComputedStyle(
        inputRef.current
      ).fontFamily;
      hiddenSpan.textContent = inputValue;
      document.body.appendChild(hiddenSpan);
      const textWidth = hiddenSpan.offsetWidth;
      document.body.removeChild(hiddenSpan);
      setInputWidth(textWidth);
    },
    []
  );

  React.useEffect(() => measureInput(), [value, measureInput]);
  const gapVar =
    size &&
    {
      lg: themeVars.input.gap.horizontal.standard.lg,
      md: themeVars.input.gap.horizontal.standard.md,
      sm: themeVars.input.gap.horizontal.standard.sm,
    }[size];
  return (
    <Stack
      _gapVar={hasError && inputProps.readOnly && !value ? "0" : gapVar}
      direction="row"
      align="center"
      justify="center"
      className={cx(
        styles.root({
          size,
          error: hasError,
          disabled: !!inputProps.disabled,
          readOnly: !!inputProps.readOnly,
        }),
        className
      )}
      ref={ref}
      noWrap
      onClick={e => {
        inputRef.current?.focus();
        if (onClick) onClick(e);
      }}
      {...rootProps}
    >
      {hasError && (
        <ExclamationTriangleFilledIcon
          aria-hidden
          className={styles.icon}
          color="critical"
          _sizeVar={themeVars.input.icon.error.sm}
        />
      )}
      <input
        ref={inputRef}
        type="number"
        {...inputProps}
        onInput={e => measureInput(e)}
        style={{
          width: inputWidth,
          ...inputProps.style,
        }}
        value={value}
        className={cx(inputProps?.className, styles.input)}
      />
      {children}
    </Stack>
  );
});
