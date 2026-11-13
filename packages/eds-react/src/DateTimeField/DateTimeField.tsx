"use client";

import { cx } from "classix";
import React from "react";
import { useId } from "react";
import {
  type DateValue,
  type DateFieldProps as BaseDateFieldProps,
  DateField as BaseDateField,
  Label as BaseLabel,
  DateInput,
  type DateSegmentProps,
  DateSegment,
} from "react-aria-components";
import {
  type CalendarDate,
  type CalendarDateTime,
  type ZonedDateTime,
} from "@internationalized/date";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import type { Props } from "../internal/htmlProps";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("DateTimeField");
import { Label } from "../internal/Label";
import { HelperText } from "../HelperText";
import { baseFieldStyles } from "../internal/BaseField";
import { themeVars } from "../theme/themeVars.css";
import * as textFieldStyles from "../TextField/TextField.css";
import * as styles from "./DateTimeField.css";
import type { SizeVariant } from "./DateTimeField.css";
import { parseDateTime } from "./utils/parseDateTime";

const LEFT_TO_RIGHT_ISOLATE = "\u2066";
const RIGHT_TO_LEFT_ISOLATE = "\u2069";
const NARROW_NO_BREAK_SPACE = "\u202F";

// We don't want to show empty segments
const isEmptySegment = (segment: DateSegmentProps["segment"]) =>
  [LEFT_TO_RIGHT_ISOLATE, RIGHT_TO_LEFT_ISOLATE].includes(segment.text);

const isCommaSegment = (segment: DateSegmentProps["segment"]) =>
  segment.type === "literal" && segment.text.includes(",");

const isSpacerSegment = (segment: DateSegmentProps["segment"]) =>
  segment.text === NARROW_NO_BREAK_SPACE;

type DateSegmentType = DateSegmentProps["segment"]["type"];

type BaseDateFieldGenericProps = BaseDateFieldProps<DateValue>;

type BaseDateFieldOwnProps = Pick<
  BaseDateFieldGenericProps,
  "name" | "granularity" | "onBlur" | "onFocus"
>;

type DateTimeFieldOwnProps = {
  /**
   * The size of the input.
   * @default "md"
   */
  size?: SizeVariant;
  /**
   * Whether to display the time in 12 or 24 hour format.
   * @default 12
   */
  hourCycle?: BaseDateFieldGenericProps["hourCycle"];
  /** Render the description assosiated with the input. */
  label?: React.ReactNode;
  /**
   * Two-letter date and time format placeholder.
   * @default { year: 'yyyy', month: 'mm', day: 'dd', hour: 'hh', minute: 'mm', second: 'ss', dayPeriod: 'aa' }
   */
  placeholder?: Partial<Record<DateSegmentType, string>>;
  /**
   * The default value (uncontrolled).
   * The value is an ISO 8601 datetime string.
   */
  defaultValue?: string | null;
  /**
   * The current value (controlled).
   * The value is an ISO 8601 datetime string.
   */
  value?: string | null;
  /**
   * Custom datetime parser. By default `parseZonedDateTime` from `@internationalized/date` is used.
   */
  dateTimeParser?: (value: string) => ZonedDateTime;
  /** Render the label assosiated with the input. */
  helperText?: React.ReactNode;
  /** Error message for the component in error state.
   * The error message will be rendered in place of the helper text.
   * If `true`, the component is displayed in error state without a message.
   **/
  error?: React.ReactNode;
  /**
   * Whether user input is required on the input before form submission.
   * @default false
   */
  required?: boolean;
  /**
   * Whether the input can be selected but not changed by the user.
   * @default false
   */
  readOnly?: boolean;
  /**
   * Whether the input is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether the field is a grid with a subgrid row template to align field elements.
   * @default false
   */
  subgrid?: boolean;
  /**
   * Handler that is called when the value changes.
   * The value is an ISO 8601 datetime string.
   */
  onChange?: (value: string) => void;
  /**
   * Show time zone when the value includes timezone info.
   */
  showTimeZone?: boolean;
} & BaseDateFieldOwnProps;

export type DateTimeFieldProps = Props<"div", DateTimeFieldOwnProps>;

export const DateTimeField = React.forwardRef<
  HTMLDivElement,
  DateTimeFieldProps
>(function DateTimeField(
  {
    className,
    defaultValue,
    disabled = false,
    error: errorProp,
    granularity = "minute",
    helperText,
    showTimeZone = false,
    hourCycle = 12,
    label,
    onChange,
    placeholder = {
      year: "yyyy",
      month: "mm",
      day: "dd",
      hour: "hh",
      minute: "mm",
      second: "ss",
      dayPeriod: "aa",
    },
    readOnly = false,
    required = false,
    size = "md",
    subgrid,
    dateTimeParser: customParser,
    value,
    ...props
  },
  ref
) {
  const base = !readOnly && !disabled;
  const helperTextId = useId();

  let error = Boolean(errorProp);
  const errorContent = typeof errorProp === "boolean" ? null : errorProp;
  const showTextInErrorState = Boolean(errorContent);
  let description = errorContent || helperText;

  if (!base && error) {
    error = false;
    description = helperText;

    logger.warn(
      'In the "readOnly" and "disabled" states, the "error" property is suppressed.'
    );
  }

  if (readOnly && disabled) {
    logger.error(
      'The "readOnly" and "disabled" states conflict with each other. It can be either the "readOnly" or the "disabled" state.'
    );
  }

  if (!label && !props["aria-labelledby"] && !props["aria-label"]) {
    logger.error(
      "Please provide `aria-labelledby` or `aria-label` if no label is given via props."
    );
  }

  const [fallbackValue, setFallbackValue] = React.useState<
    CalendarDateTime | CalendarDate | ZonedDateTime | null
  >(null);

  return (
    <BaseDateField
      ref={ref}
      className={cx(
        styles.root({ disabled, readOnly }),
        subgrid ? baseFieldStyles.subgrid : baseFieldStyles.flex,
        className
      )}
      defaultValue={parseDateTime(defaultValue, customParser)}
      value={parseDateTime(value, customParser, fallbackValue) || undefined}
      hourCycle={hourCycle}
      granularity={granularity}
      hideTimeZone={!showTimeZone}
      shouldForceLeadingZeros
      isDisabled={disabled}
      data-disabled={disabled}
      isRequired={required}
      isReadOnly={readOnly}
      isInvalid={error}
      onChange={dateTime => {
        if (dateTime) onChange?.(dateTime.toString());
        setFallbackValue(dateTime);
      }}
      {...props}
    >
      {label && (
        <Label className={baseFieldStyles.labelRow()} required={required}>
          <BaseLabel>{label}</BaseLabel>
        </Label>
      )}
      <div className={styles.inputContainer({ base, size, error, disabled })}>
        <DateInput
          className={styles.input}
          aria-describedby={description ? helperTextId : undefined}
        >
          {segment => {
            const label = placeholder[segment.type];

            if (label && segment.isPlaceholder) {
              segment.placeholder = label;
              segment.text = label;
            }

            if (isCommaSegment(segment)) {
              return (
                <>
                  <DateSegment
                    className={styles.inputSegment({
                      base,
                      readOnly,
                      disabled,
                      comma: true,
                    })}
                    segment={{ ...segment, text: "," }}
                  />
                  <DateSegment
                    className={styles.inputSegment({
                      base,
                      readOnly,
                      disabled,
                      spacer: true,
                    })}
                    segment={{ ...segment, text: NARROW_NO_BREAK_SPACE }}
                  />
                </>
              );
            }

            return (
              <DateSegment
                className={styles.inputSegment({
                  base,
                  readOnly,
                  disabled,
                  empty: isEmptySegment(segment),
                  spacer: isSpacerSegment(segment),
                })}
                segment={segment}
              />
            );
          }}
        </DateInput>
        {errorProp === true && (
          <div className={textFieldStyles.endAdornment}>
            <ExclamationTriangleFilledIcon
              _sizeVar={themeVars.input.icon.error.sm}
              color="critical"
            />
          </div>
        )}
      </div>
      {description && (
        <HelperText
          className={baseFieldStyles.descriptionRow}
          disabled={disabled}
          error={showTextInErrorState}
          id={helperTextId}
        >
          {description}
        </HelperText>
      )}
    </BaseDateField>
  );
});
