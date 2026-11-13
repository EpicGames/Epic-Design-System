/* eslint-disable react/no-multi-comp */

"use client";

import { useId } from "react";
import type {
  CSSProperties,
  ChangeEventHandler,
  FocusEventHandler,
  KeyboardEventHandler,
} from "react";
import React, { useCallback, useState } from "react";
import { cx } from "classix";
import * as BaseSlider from "@radix-ui/react-slider";
import { useDirection } from "../internal/useDirection";
import { round, clamp, isNumeric, snap, getDecimals } from "../internal/number";
import type { Props } from "../internal/htmlProps";
import { Label } from "../internal/Label";
import { useControlled } from "../internal/useControlled";
import { useLocale } from "../EDSProvider";
import * as styles from "./Slider.css";

type SliderOwnProps = {
  /** Value when controlled. */
  value?: number;
  /**
   * Initial value when uncontrolled.
   */
  defaultValue?: number;
  /** Label text. */
  label: React.ReactNode;
  /**
   * Slider value formatting.
   * @default new Intl.NumberFormat(locale)
   */
  format?: Intl.NumberFormat;
  onChange?: (value: number) => void;
  /**
   * Minimum value.
   * @default 0
   */
  min?: number;
  /**
   * Maximum value.
   * @default 100
   */
  max?: number;
  /**
   * Slider step size.
   * @default 1
   */
  step?: number;
  /** Disable slider. */
  disabled?: boolean;
  /** Name for using in forms. */
  name?: string;
};

export type SliderProps = Props<"div", SliderOwnProps>;

export const Slider = React.forwardRef<HTMLDivElement, SliderProps>(
  function Slider(props, ref) {
    const locale = useLocale();
    const {
      className,
      disabled,
      format = new Intl.NumberFormat(locale),
      label,
      max = 100,
      min = 0,
      defaultValue: defaultValueProp,
      name,
      onChange: onChangeProp,
      step = 1,
      value: valueProp,
      ...rootProps
    } = props;

    const [stateValue = min, onChange] = useControlled({
      value: valueProp,
      defaultValue: defaultValueProp,
      onChange: onChangeProp,
      componentName: "Slider",
      stateVariableName: "value",
    });

    const value = clamp(min, max, stateValue);

    const setValue = useCallback(
      (value: number) => {
        setInputValue(value.toString());
        onChange?.(round(clamp(min, max, value), getDecimals(step)));
      },
      [max, min, onChange, step]
    );

    const [inputValue, setInputValue] = useState(value.toString());
    const [inputFocused, setInputFocused] = useState(false);
    const getAdjustedValue = (newValue: number) => {
      newValue = clamp(min, max, newValue);
      newValue = snap(newValue, step, min);
      return newValue;
    };

    const adjustValueBy = (delta: number) => {
      setValue(round(getAdjustedValue(value + delta), getDecimals(step)));
    };

    const handleInputKeyDown: KeyboardEventHandler<HTMLInputElement> = e => {
      const userStep = step || 1;
      const delta = e.shiftKey ? userStep * 10 : userStep;
      if (e.key === "ArrowUp") {
        e.preventDefault();
        adjustValueBy(delta);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        adjustValueBy(-delta);
      } else if (e.key == "Enter") {
        e.preventDefault();
        (e.target as HTMLInputElement).blur();
      }
    };

    const handleInputChange: ChangeEventHandler<HTMLInputElement> = e => {
      setInputValue(e.target.value);
    };

    const handleInputFocus: FocusEventHandler<HTMLInputElement> = () => {
      setInputValue(value.toString());
      setInputFocused(true);
    };

    const handleInputBlur: FocusEventHandler<HTMLInputElement> = e => {
      setInputFocused(false);
      const userInput = e.target.value;
      let newVal = value;

      if (isNumeric(userInput)) {
        newVal = getAdjustedValue(Number(userInput));
      }

      setValue(newVal);
      setInputValue(newVal.toString());
    };

    const labelId = useId();
    const dir = useDirection();

    return (
      <div
        data-disabled={disabled}
        {...rootProps}
        className={cx(styles.slider, className)}
        ref={ref}
      >
        <Label
          variant="uiMD"
          className={styles.label}
          color="secondary"
          id={labelId}
        >
          {label}
        </Label>
        <AutosizeInput
          type="text"
          min={min}
          max={max}
          value={inputFocused ? inputValue : format.format(value)}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
          aria-labelledby={labelId}
          disabled={disabled}
        />
        <BaseSlider.Root
          className={styles.control}
          max={max}
          min={min}
          name={name}
          step={step}
          onValueChange={([value]) => setValue(value)}
          value={[value]}
          disabled={disabled}
          dir={dir} // For some reason Radix doesn't inherit correct `dir` from DirectionProvider, so we pass it explicitly here.
        >
          <BaseSlider.Track
            className={styles.track}
            style={
              {
                "--clipstart": clamp(0, 1, (value - min) / (max - min)),
              } as CSSProperties
            }
          >
            <BaseSlider.Range className={styles.range} />
          </BaseSlider.Track>
          <BaseSlider.Thumb
            className={styles.thumb}
            aria-labelledby={labelId}
          />
        </BaseSlider.Root>
      </div>
    );
  }
);

function AutosizeInput(inputProps: React.ComponentProps<"input">) {
  return (
    <div className={styles.autosizeInputRoot}>
      <input className={styles.autosizeInputField} {...inputProps} />
      <span className={styles.autosizeInputSizer} aria-hidden>
        {inputProps.value}
      </span>
    </div>
  );
}
