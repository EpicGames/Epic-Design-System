"use client";

import React, { useId, type ComponentType } from "react";
import { cx } from "classix";
/* eslint-disable @typescript-eslint/no-explicit-any -- Type assertion needed for React 18 compatibility - lazy() has stricter types in React 18 */
const InputMask = React.lazy(
  () =>
    import("@mona-health/react-input-mask") as Promise<{
      default: ComponentType<any>;
    }>
);
/* eslint-enable @typescript-eslint/no-explicit-any */
import EyeIcon from "@epicgames/eds-react/icons/EyeIcon";
import EyeSlashIcon from "@epicgames/eds-react/icons/EyeSlashIcon";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import { mergeRefs } from "../internal/mergeRefs";
import { DevConsole } from "../internal/devConsole";
import { Label } from "../internal/Label";
import { overrideProps } from "../internal/overrideProps";
import { Stack } from "../Stack";
import { HelperText } from "../HelperText";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import type { Props } from "../internal/htmlProps";
import { Text } from "../Text";
import { Button } from "../Button";
import { XButton } from "../XButton";
import { adornmentProps } from "../internal/adornmentProps";
import { baseFieldConstruction } from "../internal/BaseField/baseFieldConstruction";
import { useControlled } from "../internal/useControlled";
import { useLocalization } from "../internal/useLocalization";
import { themeVars } from "../theme/themeVars.css";
import { stringToNumberOrNull } from "../internal/stringToNumberOrNull";
import { modifyNumber } from "../internal/modifyNumber";
import {
  textFieldOwnClasses,
  type Variants,
  type FloatingLabelVariants,
} from "./textFieldConstruction";
import { CharacterCountContext } from "./CharacterCountContext";
import { CharacterCounter } from "./CharacterCounter";

const MinusPlusButtons = React.lazy(() => import("./MinusPlusButtons"));
const CopyableAdornment = React.lazy(() =>
  import("./CopyableAdornment").then(m => ({ default: m.CopyableAdornment }))
);

const logger = new DevConsole("TextField");

type TextFieldOwnProps = {
  /** The label content. */
  label?: React.ReactNode;
  /** Enable floating label behavior. */
  floatingLabel?: boolean;
  /**
   * Label to show when input is empty.
   * When the `mask` property is present, it uses the `placeholder` property as a mask placeholder.
   */
  placeholder?: string;
  /** The helper text content. */
  helperText?: React.ReactNode;
  /** If `true`, the label is displayed as required and the input element is required. */
  required?: boolean;
  /**
   * The maximum number of characters allowed. Note that this counts the
   * characters, not the code units (unlike `.length`).
   */
  characterLimit?: number;
  /**
   * The error message to be displayed when the character limit is reached.
   */
  characterLimitError?: React.ReactNode;
  /** Accessibility label for character counter, e.g. "characters left" as in "5 characters left". Use in conjunction with `characterLimit`. */
  charactersLeftLabel?: string;
  /** Accessibility label for character counter when the character limit is reached, e.g. "character limit exceeded". Use in conjunction with `characterLimit`. */
  charactersExceededLabel?: string;
  /** Show current count with limit (e.g., "0 / 50") instead of remaining count. */
  showCurrentCount?: boolean;
  /** Divider for character counter when showCurrentCount is true. @default "/" */
  characterLimitDivider?: string;
  /**
   * Display copy button. Overrides `endAdornment`.
   */
  copyable?: boolean;
  /**
   * Label for tooltip when copyable.
   */
  copyLabel?: string;
  /**
   * On copy label for tooltip when copyable.
   */
  copiedLabel?: string;
  /**
   * Reset interval in milliseconds for the copied state when copyable.
   * @default 3000
   */
  copyResetInterval?: number;
  /**
   * Error message for the component in error state.
   * The error message will be rendered in place of the helper text.
   * If `true`, the component is displayed in error state without a message.
   **/
  error?: React.ReactNode;
  /** Disable. */
  disabled?: boolean;
  /** Name for the underlying `input` or `textarea` element. */
  name?: string;
  /** Enable native autocompletion. */
  autoComplete?: AutoFill;
  /**
   * Type for the native `<input>` or `<textarea>` under  the hood. If you want to use number values, use `valueAsNumber`.
   */
  type?: "text" | "password" | "email" | "tel" | "url" | "number";
  /**
   * Mask format string, or array of regexes/strings.
   * For more info, see [react-input-mask](https://github.com/sanniassin/react-input-mask?tab=readme-ov-file#mask).
   */
  mask?: string | Array<string | RegExp>;
  /** A non-editable text with symbols or abbreviations that help users enter the proper type of information. */
  prefix?: React.ReactNode;
  /** Adds a clear button. This will override `endAdornment`. */
  clearable?: boolean;
  /** ARIA label for the clear button, e.g. "clear". */
  clearLabel?: string;
  /** Add start adornment. */
  startAdornment?: React.ReactNode;
  /** Add end adornment. */
  endAdornment?: React.ReactNode;
  /** Adds a button for showing/hiding the value, only used for password fields i.e. when `type` is set to `"password"`". This will override `endAdornment`. */
  showable?: boolean;
  /** Label for toggling value visibility when `showable` is set to true, e.g. "Show password". */
  showableLabel?: string;
  /** Make the field read-only. */
  readOnly?: boolean;
  /**
   * Whether the field is a grid with a subgrid row template to align field elements.
   * @default false
   */
  subgrid?: boolean;
  /**
   * Size. Pass `false` to remove the built-in size styles so they can be driven
   * responsively via `className` (see `textFieldClasses`). The field's own
   * children — clear button, helper text, visibility toggle — opt out with it.
   * @default "md"
   */
  size?: Variants["size"] | false;
};

export type TextFieldProps<
  Multiline extends boolean = false,
  ValueAsNumber extends boolean = false,
> = Props<
  "div",
  TextFieldOwnProps & {
    /** The current value of the text field in controlled mode. */
    value?: ValueAsNumber extends true ? number | null : string;
    /** Default value for uncontrolled mode. */
    defaultValue?: ValueAsNumber extends true ? number | null : string;
    // This prop needs to be at the top-level to correctly infer `Multiline` based on it.
    /** If `true`, a `textarea` element is rendered instead of an `input` */
    multiline?: Multiline;
    /** Ref for the TextField wrapper div. To get the ref for the input/textarea element, use `inputProps.ref` instead. */
    ref?: React.Ref<HTMLDivElement>;
    /** Native props for underlying `input` or `textarea` element. Use with caution as modifying these might break the TextField implementation. */
    inputProps?: React.ComponentPropsWithRef<
      Multiline extends true ? "textarea" : "input"
    >;
    onChange?: (
      value: ValueAsNumber extends true ? number | null : string,
      event?: React.ChangeEvent<
        Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
      >
    ) => void;

    valueAsNumber?: ValueAsNumber;
  }
>;

function getCharacterCount(str: string) {
  // The string iterator used here iterates over characters, not mere code units
  return [...str].length;
}

// @ts-ignore - forwardRef returns non-generic type
export const TextField: <
  Multiline extends boolean = false,
  ValueAsNumber extends boolean = false,
>(
  props: TextFieldProps<Multiline, ValueAsNumber>
) => React.ReactElement | null = React.forwardRef(function TextField<
  Multiline extends boolean = false,
  ValueAsNumber extends boolean = false,
>(props: TextFieldProps<Multiline, ValueAsNumber>, ref: TextFieldProps["ref"]) {
  const {
    autoComplete,
    characterLimit = null,
    characterLimitError,
    charactersLeftLabel: _charactersLeftLabel, // Exclude from rootProps.
    charactersExceededLabel: _charactersExceededLabel, // Exclude from rootProps.
    showCurrentCount,
    characterLimitDivider = "/",
    className,
    clearable,
    clearLabel: _clearLabel, // Exclude from rootProps.
    copyable,
    copyLabel: _copyLabel, // Exclude from rootProps.
    copiedLabel: _copiedLabel, // Exclude from rootProps.
    copyResetInterval,
    defaultValue,
    disabled = false,
    endAdornment: endAdornmentProp,
    error: errorProp,
    floatingLabel,
    helperText,
    inputProps,
    label,
    mask,
    multiline = false as Multiline,
    name,
    onChange: onChangeProp,
    placeholder,
    prefix,
    required = false,
    size = "md",
    startAdornment,
    type,
    value: valueProp,
    showable,
    showableLabel: _showableLabel, // Exclude from rootProps.
    readOnly,
    subgrid,
    valueAsNumber,
    ...rootProps
  } = props;

  // `size={false}` opts out of the built-in size styles for responsive use.
  // Every recipe call and every size-derived inline value reads this, so the
  // opt-out cannot be half-applied.
  const sizeVariant = size === false ? undefined : size;

  const {
    copyLabel,
    copiedLabel,
    showableLabel,
    clearLabel,
    charactersLeftLabel,
    charactersExceededLabel,
  } = useLocalization("TextField", props);

  const typeCast = React.useMemo(
    () => ({
      onChangeValue: (value: string | number | null) =>
        value as ValueAsNumber extends true ? number | null : string,
      numberValue: (value: string | number | null) => value as number,
      stringValue: (value: string | number | null) => value as string,
      onChange: (
        onChange: (
          value: ValueAsNumber extends true ? number | null : string,
          event?: React.ChangeEvent<
            Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
          >
        ) => void
      ) =>
        onChange as (
          value: ValueAsNumber extends true ? number | null : string,
          event?: React.ChangeEvent<HTMLInputElement>
        ) => void,
      onFocus: (onFocus?: React.FocusEventHandler<Element>) =>
        onFocus as (
          event?: React.FocusEvent<
            Multiline extends true ? HTMLTextAreaElement : HTMLInputElement,
            Element
          >
        ) => void,
      onBlur: (onBlur?: React.FocusEventHandler<Element>) =>
        onBlur as (
          event?: React.FocusEvent<
            Multiline extends true ? HTMLTextAreaElement : HTMLInputElement,
            Element
          >
        ) => void,
      focusEvent: (e: React.FocusEvent<Element, Element>) =>
        e as React.FocusEvent<
          Multiline extends true ? HTMLTextAreaElement : HTMLInputElement,
          Element
        >,
      inputProps: (props: typeof inputProps) =>
        props as React.ComponentPropsWithoutRef<"input">,
    }),
    []
  );

  const [value = valueAsNumber ? null : "", onChange] = useControlled({
    value: valueProp,
    defaultValue,
    onChange: onChangeProp,
    componentName: "TextField",
    stateVariableName: "value",
  });
  let stringValue: string;
  if (valueAsNumber) {
    if (value && typeCast.numberValue(value) > Number.MAX_VALUE) {
      logger.error(
        "Values larger than `Number.MAX_VALUE` are not supported with `valueAsNumber` prop."
      );
    }
    stringValue = value === null ? "" : `${value}`;
  } else {
    stringValue = typeCast.stringValue(value);
  }

  const [showPassword, setShowPassword] = React.useState<boolean>(false);
  const [lastInputTimestamp, setLastInputStamp] = React.useState<number>();
  const [isFocused, setIsFocused] = React.useState<boolean>(false);
  const intervalRef = React.useRef<NodeJS.Timeout>(undefined);
  const [screenReaderCount, setScreenReaderCount] = React.useState<number>(0);
  let inputId = useId();
  if (inputProps?.id) inputId = inputProps.id;

  if (
    !label &&
    !inputProps?.["aria-labelledby"] &&
    !inputProps?.["aria-label"]
  ) {
    logger.error(
      "Please provide `aria-labelledby` or `aria-label` via inputProps if no label is given."
    );
  }

  const labelId = useId();
  const prefixId = useId();
  const helperTextId = useId();
  const characterCountId = useId();
  const characterCount = getCharacterCount(stringValue);
  const characterLimitExceeded =
    characterLimit != null && characterCount > characterLimit;
  const hasError = Boolean(errorProp) || characterLimitExceeded;
  const errorContent = typeof errorProp === "boolean" ? null : errorProp;
  const errorMessage =
    errorContent || (characterLimitExceeded && characterLimitError);
  const helperTextContent = errorMessage || helperText;
  const showTextInErrorState = Boolean(errorMessage);

  const inputRef = React.useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  let endAdornment: React.ReactNode;

  React.useEffect(() => {
    if (!showable) {
      setShowPassword(false);
    }
  }, [showable]);

  React.useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  if (copyable && !disabled) {
    endAdornment = (
      <React.Suspense fallback={null}>
        <CopyableAdornment
          copyLabel={copyLabel}
          copiedLabel={copiedLabel}
          stringValue={stringValue}
          logger={logger}
          resetInterval={copyResetInterval}
        />
      </React.Suspense>
    );
    if (!copyLabel || !copiedLabel) {
      logger.error(
        "Please set `copyLabel` and `copiedLabel` when `copyable` prop is `true`."
      );
    }
    if (endAdornmentProp) {
      logger.warn(
        "`endAdornment` is overridden when `copyable` prop is `true`."
      );
    }
  } else if (type == "password" && showable) {
    endAdornment = (
      <Button
        onClick={() => setShowPassword(!showPassword)}
        icon={showPassword ? <EyeSlashIcon /> : <EyeIcon />}
        variant="ghost"
        role="switch"
        aria-label={showableLabel}
        aria-checked={showPassword}
        // The opt-out cascades: no built-in sizing survives inside an
        // opted-out field.
        size={size === false ? false : "sm"}
      ></Button>
    );
    if (!showableLabel) {
      logger.error(
        "Please set `showableLabel` when `showable` prop is `true`."
      );
    }
    if (endAdornmentProp) {
      logger.warn(
        "`endAdornment` is overridden when `showable` prop is `true`."
      );
    }
  } else {
    endAdornment = endAdornmentProp;
  }

  const updateScreenReaderCount = React.useCallback(() => {
    // For more information, see https://github.com/alphagov/govuk-frontend/blob/a781c134e51dd5b022dda6c54a6b8fc38ec9b7a5/packages/govuk-frontend/src/govuk/components/character-count/character-count.mjs#L214
    if (!lastInputTimestamp || Date.now() - 500 >= lastInputTimestamp) {
      // Update the screen reader count only if there has been changes. Best would be to compare the text value itself but there were some issues..
      const currentCount = getCharacterCount(inputRef.current?.value || "");
      if (currentCount !== screenReaderCount) {
        setScreenReaderCount(currentCount);
      }
    }
  }, [lastInputTimestamp, screenReaderCount]);

  function getCharacterCountHandlers<T extends Element>(
    characterLimit?: boolean
  ) {
    return characterLimit
      ? {
          onKeyUp: () => {
            setLastInputStamp(Date.now());
          },
          onFocus: (e: React.FocusEvent<T>) => {
            setIsFocused(true);
            if (inputProps?.onFocus) {
              typeCast.onFocus(inputProps?.onFocus)(typeCast.focusEvent(e));
            }
            intervalRef.current = setInterval(() => {
              updateScreenReaderCount();
            }, 1000);
          },
          onBlur: (e: React.FocusEvent<T>) => {
            setIsFocused(false);
            clearInterval(intervalRef.current);
            if (inputProps?.onBlur) {
              typeCast.onBlur(inputProps?.onBlur)(typeCast.focusEvent(e));
            }
          },
        }
      : {
          onFocus: (e: React.FocusEvent<T>) => {
            setIsFocused(true);
            if (inputProps?.onFocus) {
              typeCast.onFocus(inputProps?.onFocus)(typeCast.focusEvent(e));
            }
          },
          onBlur: (e: React.FocusEvent<T>) => {
            setIsFocused(false);
            if (inputProps?.onBlur) {
              typeCast.onBlur(inputProps?.onBlur)(typeCast.focusEvent(e));
            }
          },
        };
  }

  const commonProps = {
    autoComplete,
    disabled,
    name,
    required,
    onChange: (
      e: React.ChangeEvent<
        Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
      >
    ) => {
      if (valueAsNumber) {
        const numberValue = stringToNumberOrNull(e.target.value);
        if (numberValue !== value)
          onChange?.(typeCast.onChangeValue(numberValue), e);
      } else {
        onChange?.(typeCast.onChangeValue(e.target.value), e);
      }
    },
    value: stringValue,
    "aria-labelledby": [
      label && labelId,
      prefix && prefixId,
      inputProps?.["aria-labelledby"],
    ]
      .filter(Boolean)
      .join(" "),
    "aria-describedby": [
      helperTextContent && helperTextId,
      characterLimit !== null && characterCountId,
      inputProps?.["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" "),
    "aria-invalid": hasError,
    "aria-live": "polite", // needed to not interrupt the "x characters left" msg
    ...inputProps,
    ref: mergeRefs(
      inputProps?.ref as
        | React.ForwardedRef<
            Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
          >
        | undefined,
      inputRef as React.RefObject<
        Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
      >
    ) as React.Ref<
      Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
    >,
    id: inputId,
    placeholder,
    className: cx(
      textFieldOwnClasses.input({ size, floatingLabel: !!floatingLabel }),
      inputProps?.className
    ),
    ...getDisabledClickHandlers<
      Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
    >(disabled),
    ...getCharacterCountHandlers<
      Multiline extends true ? HTMLTextAreaElement : HTMLInputElement
    >(characterLimit != null),
  } as Partial<
    React.ComponentPropsWithRef<Multiline extends true ? "textarea" : "input">
  >;

  if (floatingLabel && placeholder && !mask) {
    logger.error("`placeholder` is not supported with `floatingLabel=true`");
    delete commonProps.placeholder;
  }
  if (floatingLabel && multiline) {
    logger.error("`multiline` is not supported with `floatingLabel=true`");
  }
  if (floatingLabel && type === "number") {
    logger.error('`type="number"` is not supported with `floatingLabel=true`');
  }
  if (floatingLabel && prefix) {
    logger.error("`prefix` is not supported with `floatingLabel=true`");
  }
  if (floatingLabel && valueAsNumber) {
    logger.error("`valueAsNumber` is not supported with `floatingLabel=true`");
  }

  if (clearable && (value || (valueAsNumber && value !== null))) {
    endAdornment = (
      <XButton
        noDisabledOpacity
        disabled={disabled || readOnly}
        variant="solid"
        size={size === false ? false : size === "sm" ? "xs" : "sm"}
        onClick={() => {
          onChange?.(typeCast.onChangeValue(valueAsNumber ? null : ""));
          inputRef.current?.focus();
        }}
        aria-label={clearLabel}
      />
    );

    if (!clearLabel) {
      logger.error("Please set `clearLabel` when `clearable` prop is `true`.");
    }
  }

  if (
    characterLimit !== null &&
    (!charactersLeftLabel || !charactersExceededLabel)
  ) {
    logger.error(
      "Please set `charactersLeftLabel` and `charactersExceededLabel` when `characterLimit` prop is used."
    );
  }

  const floatingLabelPosition: FloatingLabelVariants["position"] =
    value || value === 0 || (isFocused && !commonProps.readOnly) || mask
      ? "top"
      : "center";

  const characterCounter = characterLimit != null && (
    <CharacterCounter
      id={characterCountId}
      disabled={disabled}
      charactersLeftLabel={charactersLeftLabel}
      charactersExceededLabel={charactersExceededLabel}
      showCurrentCount={showCurrentCount}
      divider={characterLimitDivider}
      className={
        floatingLabel ? baseFieldConstruction.descriptionRow : undefined
      }
    />
  );

  const normalInputProps = {
    type: type === "password" && showPassword ? "text" : type,
    readOnly,
    ...(commonProps as React.ComponentProps<"input">),
  } as const;

  return (
    <CharacterCountContext.Provider
      value={{
        characterCount,
        characterLimit: characterLimit === null ? undefined : characterLimit,
        screenReaderCount,
      }}
    >
      <div
        {...rootProps}
        ref={ref}
        className={cx(
          textFieldOwnClasses.root,
          subgrid ? baseFieldConstruction.subgrid : baseFieldConstruction.flex,
          className
        )}
        data-readonly={readOnly}
        data-disabled={disabled}
        aria-disabled={disabled} // to put the whole textfield component in disabled state (e.g. to not run a11y color checks)
      >
        {!floatingLabel && (label || characterLimit != null) && (
          <Stack
            className={baseFieldConstruction.labelRow()}
            direction="row"
            noWrap
            gap={12}
          >
            <Label id={labelId} htmlFor={inputId} required={required}>
              {label}
            </Label>
            {characterCounter}
          </Stack>
        )}
        <label
          htmlFor={inputId}
          className={cx(
            textFieldOwnClasses.field({
              size,
              readOnly: !!readOnly,
              floatingLabel,
            })
          )}
          aria-invalid={hasError}
        >
          {startAdornment && (
            <div className={textFieldOwnClasses.startAdornment}>
              {overrideProps(
                startAdornment,
                adornmentProps(
                  startAdornment,
                  // Opted out: inject no sizing at all. An adornment is the
                  // consumer's own element, and `_sizeVar` becomes an inline
                  // style they could only beat with `!important`. Passing `{}`
                  // rather than `{_sizeVar: undefined}` matters — `cloneElement`
                  // would overwrite their own value with the undefined.
                  sizeVariant
                    ? {
                        _sizeVar: {
                          lg: themeVars.input.icon.lg,
                          md: themeVars.input.icon.md,
                          sm: themeVars.input.icon.sm,
                        }[sizeVariant],
                      }
                    : {},
                  undefined,
                  disabled
                )
              )}
            </div>
          )}
          <Stack
            direction="column"
            justify="center"
            gap={0}
            className={textFieldOwnClasses.textAndLabelContainer}
          >
            {floatingLabel && (
              <Label
                as="span"
                id={labelId}
                asteriskColor="secondary"
                required={required}
                className={textFieldOwnClasses.floatingLabel({
                  position: floatingLabelPosition,
                  size,
                })}
                variant={floatingLabelPosition === "top" ? "uiSM" : "uiMD"}
              >
                {label}
              </Label>
            )}
            <Stack
              noWrap
              direction="row"
              align="center"
              gap={0}
              className={textFieldOwnClasses.textContainer}
            >
              {prefix && (
                <Text
                  variant="uiMD"
                  color="secondary"
                  className={textFieldOwnClasses.prefix}
                  id={prefixId}
                >
                  {prefix}
                </Text>
              )}
              {mask && (
                <Text
                  variant="uiMD"
                  color="secondary"
                  className={cx(
                    textFieldOwnClasses.input({ size }),
                    textFieldOwnClasses.mask
                  )}
                  aria-hidden
                >
                  <span style={{ color: "transparent" }}>{value}</span>
                  {commonProps.placeholder?.slice(stringValue.length)}
                </Text>
              )}
              {!multiline ? (
                mask ? (
                  <React.Suspense fallback={<input {...normalInputProps} />}>
                    <InputMask
                      mask={mask}
                      maskPlaceholder={null} // Remove react-input-mask's placeholder, since we use our own custom mask placeholder to color it correctly.
                      type={type === "password" && showPassword ? "text" : type}
                      readOnly={readOnly}
                      {...(commonProps as React.ComponentProps<"input">)}
                      // react-input-mask API typings and docs are wrong: `ref` should be used instead of `inputRef`:
                      // https://github.com/sanniassin/react-input-mask/blob/565475b8c55d5ccdd20dfe26a3a8e893f61a4c08/src/index.js
                      // @ts-ignore
                      ref={commonProps.ref}
                    />
                  </React.Suspense>
                ) : (
                  <input {...normalInputProps} />
                )
              ) : (
                <textarea
                  rows={6}
                  readOnly={readOnly}
                  {...(commonProps as React.ComponentProps<"textarea">)}
                />
              )}
            </Stack>
          </Stack>
          {type === "number" && (
            <React.Suspense fallback={null}>
              <MinusPlusButtons
                onChange={direction =>
                  modifyNumber({
                    stringValue,
                    direction,
                    inputProps: typeCast.inputProps(inputProps),
                    valueAsNumber,
                    onChange: typeCast.onChange(onChange),
                  })
                }
                inputProps={typeCast.inputProps(inputProps)}
                value={value}
                readOnly={readOnly || disabled}
                disabled={disabled}
              />
            </React.Suspense>
          )}
          {(errorProp === true || endAdornment) && (
            <Stack
              align="center"
              direction="row"
              _gapVar={
                // Undefined when opted out, so no inline custom property is
                // written and the consumer's own CSS is free to win.
                sizeVariant &&
                {
                  lg: themeVars.input.gap.horizontal.standard.lg,
                  md: themeVars.input.gap.horizontal.standard.md,
                  sm: themeVars.input.gap.horizontal.standard.sm,
                }[sizeVariant]
              }
              className={textFieldOwnClasses.endAdornment}
            >
              {errorProp === true && (
                <ExclamationTriangleFilledIcon
                  _sizeVar={themeVars.input.icon.error.sm}
                  color="critical"
                />
              )}
              {endAdornment &&
                (clearable
                  ? endAdornment
                  : overrideProps(
                      endAdornment,
                      adornmentProps(
                        endAdornment,
                        // Opted out: inject no sizing, leaving the consumer's
                        // own adornment props untouched. See the start
                        // adornment above.
                        sizeVariant
                          ? {
                              _sizeVar: {
                                lg: themeVars.input.icon.lg,
                                md: themeVars.input.icon.md,
                                sm: themeVars.input.icon.sm,
                              }[sizeVariant],
                            }
                          : {},
                        undefined,
                        disabled
                      )
                    ))}
            </Stack>
          )}
        </label>
        {!!helperTextContent || (floatingLabel && characterCounter) ? (
          <Stack gap={8} direction="row">
            {helperTextContent && (
              <HelperText
                className={baseFieldConstruction.descriptionRow}
                error={showTextInErrorState}
                disabled={disabled}
                id={helperTextId}
                // The opt-out cascades into the field's own children.
                size={size === false ? false : "sm"}
              >
                {helperTextContent}
              </HelperText>
            )}
            {floatingLabel && characterCounter}
          </Stack>
        ) : null}
      </div>
    </CharacterCountContext.Provider>
  );
});
