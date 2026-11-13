/* eslint-disable react/no-multi-comp */

"use client";

import {
  isSameDay,
  isToday,
  parseDate,
  type DateValue as IDateValue,
} from "@internationalized/date";
import { useId } from "react";
import { cx } from "classix";
import React, { lazy, Suspense, type ComponentType } from "react";
/* eslint-disable @typescript-eslint/no-explicit-any -- Type assertion needed for React 18 compatibility - lazy() has stricter types in React 18 */
const Calendar = lazy(
  () =>
    import("../react-aria-imports/Calendar") as Promise<{
      default: ComponentType<any>;
    }>
);
const RangeCalendar = lazy(
  () =>
    import("../react-aria-imports/RangeCalendar") as Promise<{
      default: ComponentType<any>;
    }>
);
/* eslint-enable @typescript-eslint/no-explicit-any */
import {
  DatePicker,
  DateRangePicker,
  ButtonContext as RACButtonContext,
  useContextProps,
  DateInput,
  DateSegment,
  CalendarCell,
  CalendarHeaderCell,
  CalendarGrid,
  CalendarGridHeader,
  CalendarGridBody,
  Group as CalendarGroup,
  Heading as CalendarHeading,
  Label as CalendarLabel,
  Dialog as CalendarDialog,
  RangeCalendarStateContext,
  type CalendarProps,
} from "react-aria-components";
import { type DateValue, useButton } from "react-aria";
import CalendarIcon from "@epicgames/eds-react/icons/CalendarIcon";
import ChevronLeftIcon from "@epicgames/eds-react/icons/ChevronLeftIcon";
import ChevronRightIcon from "@epicgames/eds-react/icons/ChevronRightIcon";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import { IconButton, type IconButtonProps } from "../IconButton";
import { HelperText } from "../HelperText";
import { type Props } from "../internal/htmlProps";
import { Label } from "../internal/Label";
import { Internal_Popover } from "../internal/Popover";
import { Stack } from "../Stack";
import { baseFieldStyles } from "../internal/BaseField";
import * as textFieldStyles from "../TextField/TextField.css";
import * as menuStyles from "../Menu/Menu.css";
import { useLocalization } from "../internal/useLocalization";
import { textClasses } from "../Text/Text.css";
import { Text } from "../Text";
import { themeVars } from "../theme/themeVars.css";
import { type Direction, useDirection } from "../internal/useDirection";
import { DevConsole } from "../internal/devConsole";
import * as styles from "./DateField.css";

const logger = new DevConsole("DateField");

type RangeValue = {
  start: string;
  end: string;
};

type RangeDateValue = {
  start: DateValue;
  end: DateValue;
};

const rangeValuesToDateValues = (value: RangeValue | null) => {
  let parsedValues: RangeDateValue | null = null;
  if (value) {
    parsedValues = {
      start: parseDate(value.start),
      end: parseDate(value.end),
    };
  }
  return parsedValues;
};

const rangeDateValuesToStringValues = (value: RangeDateValue) => ({
  start: value.start.toString(),
  end: value.end.toString(),
});

const createIsDateUnavailable = (
  minValue: IDateValue | null,
  maxValue: IDateValue | null
) => {
  if (!minValue && !maxValue) return undefined;
  return (date: IDateValue) => {
    if (minValue && date.compare(minValue) < 0) return true;
    if (maxValue && date.compare(maxValue) > 0) return true;
    return false;
  };
};

/**
 * Reports the range calendar's pending first pick (its anchor date) to the
 * consumer. Rendered inside `RangeCalendar`, so it unmounts with the popover;
 * an outstanding start is cleared with `null` then.
 */
const RangeStartObserver: React.FC<{
  onRangeStartChange?: (rangeStart: string | null) => void;
}> = ({ onRangeStartChange }) => {
  const state = React.useContext(RangeCalendarStateContext);
  const rangeStart = state?.anchorDate ? state.anchorDate.toString() : null;
  // Latest callback in a ref, so an inline consumer callback is not an effect dep.
  const callbackRef = React.useRef(onRangeStartChange);
  const reportedRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    callbackRef.current = onRangeStartChange;
  }, [onRangeStartChange]);

  React.useEffect(() => {
    if (rangeStart === reportedRef.current) return;
    reportedRef.current = rangeStart;
    callbackRef.current?.(rangeStart);
  }, [rangeStart]);

  React.useEffect(
    () => () => {
      if (reportedRef.current !== null) {
        reportedRef.current = null;
        callbackRef.current?.(null);
      }
    },
    []
  );

  return null;
};

const CalendarContent: React.FC<
  Pick<DateFieldProps, "timeZone" | "previousMonthLabel" | "nextMonthLabel"> & {
    rangeSelector?: boolean;
    dir: Direction;
    selectedDay?: DateValue | null;
  }
> = ({
  rangeSelector,
  dir,
  nextMonthLabel,
  previousMonthLabel,
  selectedDay,
  timeZone,
}) => (
  <>
    <Stack
      as="header"
      direction="row"
      align="center"
      justify="space-between"
      className={styles.header}
    >
      <CalendarButton
        slot="previous"
        icon={dir === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        aria-label={previousMonthLabel}
        size="sm"
        round={true}
      />
      {/* @ts-ignore - react-aria-components types are incompatible between React 18/19 (bigint in ReactNode) */}
      <CalendarHeading className={styles.month} />
      <CalendarButton
        slot="next"
        icon={dir === "rtl" ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        aria-label={nextMonthLabel}
        size="sm"
        round={true}
      />
    </Stack>
    {/* @ts-ignore - react-aria-components types are incompatible between React 18/19 */}
    <CalendarGrid
      className={styles.grid}
      weekdayStyle="short"
      data-range={rangeSelector || undefined}
    >
      {/* @ts-ignore - react-aria-components types are incompatible between React 18/19 */}
      <CalendarGridHeader>
        {day => (
          // @ts-ignore - react-aria-components types are incompatible between React 18/19
          <CalendarHeaderCell className={styles.week}>{day}</CalendarHeaderCell>
        )}
      </CalendarGridHeader>
      {/* @ts-ignore - react-aria-components types are incompatible between React 18/19 */}
      <CalendarGridBody>
        {date => (
          // @ts-ignore - react-aria-components types are incompatible between React 18/19
          <CalendarCell
            className={styles.day}
            date={date}
            data-eds-selected={
              selectedDay
                ? isSameDay(selectedDay, date) || undefined
                : undefined
            }
            data-today={
              timeZone ? isToday(date, timeZone) || undefined : undefined
            }
          />
        )}
      </CalendarGridBody>
    </CalendarGrid>
  </>
);

export type DateFieldProps<DateRange extends boolean = false> = Props<
  "div",
  {
    /** Label text */
    label?: React.ReactNode;
    /** Date in YYYY-MM-DD format. */
    value: DateRange extends true ? RangeValue | null : string | null;
    /** The minimum allowed date that a user may select. Date in YYYY-MM-DD format. */
    minValue?: string | null;
    /** The maximum allowed date that a user may select.  Date in YYYY-MM-DD format. */
    maxValue?: string | null;
    /** Called with the new value in YYYY-MM-DD format. */
    onChange?: (newValue: DateRange extends true ? RangeValue : string) => void;
    /**
     * Range mode only. Called with the first day picked in the calendar, in
     * YYYY-MM-DD format, before the range is complete, and with `null` when
     * that pending range completes or the calendar closes with it unfinished.
     * Use it to derive `minValue`/`maxValue` (for example a maximum range
     * length) while the user picks the second day. Dates typed into the
     * inputs do not create a pending range.
     */
    onRangeStartChange?: DateRange extends true
      ? (rangeStart: string | null) => void
      : never;
    /** Required for highlighting the current day. `undefined` will disable the current-day highlight. */
    timeZone: string | undefined;
    /** Accessibility label for the "calendar" button. */
    calendarButtonLabel?: string;
    /** Accessibility label for the "previous month" button. */
    previousMonthLabel?: string;
    /** Accessibility label for the "next month" button. */
    nextMonthLabel?: string;
    /**
     * Screen reader announcement suffix when a date is selected, e.g. "selected".
     * @default undefined
     */
    selectedDateLabel?: string;
    /** The helper text content. */
    helperText?: React.ReactNode;
    /**
     * Error message for the component in error state.
     * The error message will be rendered in place of the helper text.
     * If `true`, the component is displayed in error state without a message.
     **/
    error?: React.ReactNode;
    /**
     * DateField size.
     * @default "md"
     */
    size?: "lg" | "md" | "sm";
    /** Disable the DateField */
    disabled?: boolean;
    /** When true, the field is read-only but still allows text selection */
    readOnly?: boolean;
    /** Whether the field is required. */
    required?: boolean;
    /**
     * Whether the field is a grid with a subgrid row template to align field elements.
     */
    subgrid?: boolean;
    /**
     * Allow user to select a date range. This changes `value` and `onChange` prop types.
     */
    rangeSelector?: DateRange;
  } & Pick<CalendarProps<DateValue>, "firstDayOfWeek">
>;

// @ts-ignore - forwardRef returns non-generic type
export const DateField: <DateRange extends boolean = false>(
  props: DateFieldProps<DateRange>
) => React.ReactElement | null = React.forwardRef(function DateField<
  DateRange extends boolean = false,
>(props: DateFieldProps<DateRange>, ref: DateFieldProps["ref"]) {
  const {
    rangeSelector,
    disabled,
    error,
    helperText,
    label,
    maxValue,
    minValue,
    onChange,
    onRangeStartChange,
    required,
    size = "md",
    timeZone,
    value,
    readOnly,
    firstDayOfWeek: _firstDayOfWeek, // We don't want these in rootProps.
    calendarButtonLabel: _calendarButtonLabel,
    previousMonthLabel: _previousMonthLabel,
    nextMonthLabel: _nextMonthLabel,
    selectedDateLabel: _selectedDateLabel,
    subgrid,
    ...rootProps
  } = props;

  const {
    calendarButtonLabel,
    firstDayOfWeek,
    nextMonthLabel,
    previousMonthLabel,
    selectedDateLabel,
  } = useLocalization("DateField", props);
  const dir = useDirection();
  const helperTextId = useId();
  const errorContent = typeof error === "boolean" ? null : error;

  const helperTextContent = errorContent || helperText;
  const showTextInErrorState = Boolean(errorContent);

  if (!label && !rootProps["aria-labelledby"] && !rootProps["aria-label"]) {
    logger.error(
      "Please provide `aria-labelledby` or `aria-label` if no label is given via props."
    );
  }

  const hasInvalidMinMax =
    !!minValue &&
    !!maxValue &&
    parseDate(minValue).compare(parseDate(maxValue)) > 0;

  if (hasInvalidMinMax) {
    logger.error(
      `\`minValue\` must be less than or equal to \`maxValue\`. Received minValue: "${minValue}", maxValue: "${maxValue}". Both constraints will be ignored.`
    );
  }

  const safeMinValue = hasInvalidMinMax ? null : minValue;
  const safeMaxValue = hasInvalidMinMax ? null : maxValue;

  // Helper functions for casting the types for multi/single modes.
  const typeCast = React.useMemo(
    () => ({
      onChangeSingle: (
        onChange: (
          newValue: DateRange extends true ? RangeValue : string
        ) => void
      ) =>
        ((newValue: DateRange extends true ? RangeValue : string) =>
          onChange(newValue)) as (newValue: string | null) => void,
      onChangeRange: (
        onChange: (
          newValue: DateRange extends true ? RangeValue : string
        ) => void
      ) =>
        ((newValue: DateRange extends true ? RangeValue : string) =>
          onChange(newValue)) as (newValue: RangeValue) => void,
      definedSingleValue: (value: DateFieldProps<DateRange>["value"]) =>
        value as string,
      rangeValue: (value: DateFieldProps<DateRange>["value"]) =>
        value as RangeValue | null,
    }),
    []
  );

  if (rangeSelector) {
    const range: RangeDateValue | null = rangeValuesToDateValues(
      typeCast.rangeValue(value)
    );
    return (
      <DateRangePicker
        isReadOnly={readOnly}
        value={range}
        minValue={safeMinValue ? parseDate(safeMinValue) : null}
        maxValue={safeMaxValue ? parseDate(safeMaxValue) : null}
        onChange={newValue => {
          if (newValue && onChange && !readOnly)
            typeCast.onChangeRange(onChange)(
              rangeDateValuesToStringValues(newValue)
            );
        }}
        className={cx(
          styles.root({ readOnly: !!readOnly }),
          textFieldStyles.root,
          subgrid ? baseFieldStyles.subgrid : baseFieldStyles.flex
        )}
        isDisabled={disabled}
        isRequired={required}
        {...rootProps}
        // @ts-ignore - Different ref types
        onFocus={props.onFocus}
        ref={ref}
      >
        {label && (
          <Label className={baseFieldStyles.labelRow()} required={required}>
            <CalendarLabel>{label}</CalendarLabel>
          </Label>
        )}
        <CalendarGroup
          className={cx(
            textFieldStyles.field({ size, readOnly: !!readOnly }),
            styles.field({ rangeSelector })
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={helperTextContent ? helperTextId : undefined}
        >
          <DateInput
            slot="start"
            className={cx(
              textFieldStyles.input({ size }),
              styles.input({ rangeSelector })
            )}
          >
            {segment => (
              <DateSegment segment={segment} className={styles.inputSegment} />
            )}
          </DateInput>
          <Text
            variant="uiMD"
            color="secondary"
            className={styles.rangeDateSeparator}
            aria-hidden="true"
          >
            {"\u2014"}
          </Text>
          <DateInput
            slot="end"
            className={cx(
              textFieldStyles.input({ size }),
              styles.input({ rangeSelector })
            )}
          >
            {segment => (
              <DateSegment segment={segment} className={styles.inputSegment} />
            )}
          </DateInput>
          <Stack
            align="center"
            direction="row"
            gap={4}
            className={cx(
              textFieldStyles.endAdornment,
              styles.rangeCalendarButton
            )} // Extra wrapper div because the adornment CSS expects it.
          >
            {error === true && (
              <ExclamationTriangleFilledIcon
                _sizeVar={themeVars.input.icon.error.sm}
                color="critical"
              />
            )}
            <CalendarButton
              icon={<CalendarIcon />}
              aria-label={calendarButtonLabel}
              isDisabled={disabled || readOnly}
              size="sm"
            />
          </Stack>
        </CalendarGroup>
        {helperTextContent && (
          <HelperText
            className={baseFieldStyles.descriptionRow}
            error={showTextInErrorState}
            disabled={disabled}
            id={helperTextId}
          >
            {helperTextContent}
          </HelperText>
        )}
        <Internal_Popover
          data-prevent-modal-close={true}
          className={cx(
            styles.popover,
            styles.popoverClip,
            textClasses.classNames.base,
            textClasses.classNames.variants.variant.uiMD
          )}
        >
          <CalendarDialog
            className={cx(menuStyles.menu({ size }), styles.menu)}
          >
            <Suspense fallback={null}>
              <RangeCalendar
                firstDayOfWeek={
                  firstDayOfWeek as CalendarProps<DateValue>["firstDayOfWeek"]
                }
                isDateUnavailable={createIsDateUnavailable(
                  safeMinValue ? parseDate(safeMinValue) : null,
                  safeMaxValue ? parseDate(safeMaxValue) : null
                )}
              >
                <RangeStartObserver onRangeStartChange={onRangeStartChange} />
                <CalendarContent
                  {...{
                    timeZone,
                    previousMonthLabel,
                    nextMonthLabel,
                    dir,
                    rangeSelector,
                  }}
                />
              </RangeCalendar>
            </Suspense>
          </CalendarDialog>
        </Internal_Popover>
      </DateRangePicker>
    );
  } else {
    const selectedDay = value
      ? parseDate(typeCast.definedSingleValue(value))
      : null;
    return (
      <DatePicker
        value={selectedDay}
        minValue={safeMinValue ? parseDate(safeMinValue) : null}
        maxValue={safeMaxValue ? parseDate(safeMaxValue) : null}
        isReadOnly={readOnly}
        onChange={newValue => {
          if (newValue && onChange && !readOnly)
            typeCast.onChangeSingle(onChange)(newValue.toString());
        }}
        className={cx(
          styles.root({ readOnly: !!readOnly }),
          textFieldStyles.root,
          subgrid ? baseFieldStyles.subgrid : baseFieldStyles.flex
        )}
        isDisabled={disabled}
        isRequired={required}
        {...rootProps}
        // @ts-ignore - Different ref types
        onFocus={props.onFocus}
        ref={ref}
      >
        {label && (
          <Label className={baseFieldStyles.labelRow()} required={required}>
            <CalendarLabel>{label}</CalendarLabel>
          </Label>
        )}
        <CalendarGroup
          className={cx(
            textFieldStyles.field({ size, readOnly: !!readOnly }),
            styles.field({ rangeSelector })
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={helperTextContent ? helperTextId : undefined}
        >
          <DateInput
            className={cx(
              textFieldStyles.input({ size }),
              styles.input({ rangeSelector })
            )}
          >
            {segment => (
              <DateSegment segment={segment} className={styles.inputSegment} />
            )}
          </DateInput>
          <Stack
            align="center"
            direction="row"
            _gapVar={
              {
                lg: themeVars.input.gap.horizontal.standard.lg,
                md: themeVars.input.gap.horizontal.standard.md,
                sm: themeVars.input.gap.horizontal.standard.sm,
              }[size]
            }
            className={styles.adornmentContainer}
          >
            {error === true && (
              <ExclamationTriangleFilledIcon
                _sizeVar={themeVars.input.icon.error.sm}
                color="critical"
              />
            )}
            <div
              className={textFieldStyles.endAdornment} // Extra wrapper div because the adornment CSS expects it.
            >
              <CalendarButton
                icon={<CalendarIcon />}
                aria-label={calendarButtonLabel}
                isDisabled={disabled || readOnly}
                size="sm"
              />
            </div>
          </Stack>
        </CalendarGroup>
        {helperTextContent && (
          <HelperText
            className={baseFieldStyles.descriptionRow}
            error={showTextInErrorState}
            disabled={disabled}
            id={helperTextId}
          >
            {helperTextContent}
          </HelperText>
        )}
        <Internal_Popover className={cx(styles.popover, styles.popoverClip)}>
          <CalendarDialog
            className={cx(menuStyles.menu({ size }), styles.menu)}
          >
            <Suspense fallback={null}>
              <Calendar
                firstDayOfWeek={
                  firstDayOfWeek as CalendarProps<DateValue>["firstDayOfWeek"]
                }
                isDateUnavailable={createIsDateUnavailable(
                  safeMinValue ? parseDate(safeMinValue) : null,
                  safeMaxValue ? parseDate(safeMaxValue) : null
                )}
              >
                <CalendarContent
                  {...{
                    timeZone,
                    previousMonthLabel,
                    nextMonthLabel,
                    dir,
                    selectedDay,
                  }}
                />
              </Calendar>
            </Suspense>
          </CalendarDialog>
        </Internal_Popover>
        <SelectedDateAnnouncer
          value={value as string | null}
          timeZone={timeZone}
          selectedDateLabel={selectedDateLabel}
        />
      </DatePicker>
    );
  }
});

// Visually hidden live region to announce date changes to screen readers.
// react-aria's aria-describedby description element uses `inert`, which
// prevents VoiceOver from tracking text mutations (causing stale reads).
const SelectedDateAnnouncer: React.FC<{
  value: string | null;
  timeZone: string | undefined;
  selectedDateLabel: string | undefined;
}> = ({ value, timeZone, selectedDateLabel }) => {
  const prevValueRef = React.useRef<string | null | undefined>(undefined);
  const [announcement, setAnnouncement] = React.useState("");
  React.useEffect(() => {
    // Only announce when value changes from a previously-set value (skip initial mount).
    if (
      prevValueRef.current !== undefined &&
      value !== prevValueRef.current &&
      value
    ) {
      try {
        const date = parseDate(value).toDate(timeZone ?? "UTC");
        const formatted = date.toLocaleDateString(undefined, {
          month: "long",
          day: "numeric",
          year: "numeric",
        });
        setAnnouncement(
          selectedDateLabel ? `${formatted} ${selectedDateLabel}` : formatted
        );
      } catch {
        // If parsing fails, don't announce.
      }
    }
    prevValueRef.current = value;
  }, [value, timeZone, selectedDateLabel]);
  return (
    <span className={styles.srOnly} aria-live="polite" aria-atomic="true">
      {announcement}
    </span>
  );
};

const CalendarButton = React.forwardRef(function CalendarButton(
  {
    icon,
    size,
    round = false,
    ...props
  }: IconButtonProps & Parameters<typeof useButton>[0],
  ref: React.ForwardedRef<HTMLButtonElement>
) {
  // From https://react-spectrum.adobe.com/react-aria/Button.html#hooks
  // Merge the local props and ref with the ones provided via context.
  [props, ref] = useContextProps(props, ref, RACButtonContext);
  const { buttonProps } = useButton(props, ref);

  return (
    <IconButton
      {...buttonProps}
      variant="ghost"
      round={round}
      size={size}
      icon={icon}
      ref={ref}
    />
  );
});
