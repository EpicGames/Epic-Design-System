/* eslint-disable jsx-a11y/no-static-element-interactions */

"use client";

import React from "react";
import {
  FloatingPortal,
  FloatingFocusManager,
  useMergeRefs,
} from "@floating-ui/react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useId } from "react";
import { cx } from "classix";
import { HelperText } from "../../HelperText";
import { Label } from "../../internal/Label";
import * as menuStyles from "../../Menu/Menu.css";
import { adornmentProps } from "../../internal/adornmentProps";
import { overrideProps } from "../../internal/overrideProps";
import { XButton } from "../../XButton";
import { getDisabledClickHandlers } from "../../internal/disabledClickHandlers";
import { baseFieldStyles } from "../../internal/BaseField";
import { useThemeClass, useDensityMode } from "../../EDSProvider";
import { Text } from "../../Text";
import { IndicatorCircular } from "../../ProgressIndicator/IndicatorCircular";
import { useControlled } from "../../internal/useControlled";
import { comboBoxMenuZIndex } from "../../internal/consts";
import { usePreviousValue } from "../../internal/usePreviousValue";
import { ChipGroup } from "../../ChipGroup";
import { Chip } from "../../Chip";
import { themeVars } from "../../theme";
import { ExclamationTriangleFilledIcon } from "../../icons/ExclamationTriangleFilledIcon";
import { Stack } from "../../Stack";
import { useModalPortalContainer } from "../../internal/ModalPortalContext";
import * as styles from "./1-ComboBox.css";
import {
  analyzeProps,
  formatDisplayText,
  isFreeSoloDuplicate,
  printErrors,
  resolveSingleLineSelection,
  isSelected,
  estimateListItemHeight,
} from "./utils";
import type {
  Option,
  ComboBoxProps,
  ComboBoxFreeSoloAddOption,
} from "./ComboBox.types";
import {
  ComboBoxInput,
  ComboBoxItem,
  ComboBoxButton,
  ComboBoxFormInputs,
  ComboBoxText,
  ComboBoxListItemContainer,
} from "./components";
import { useFloatingList } from "./hooks";
import { listboxStyle } from "./hooks/popupSizing";

// @ts-ignore - forwardRef returns non-generic type
export const ComboBox: <
  Value extends (IsFreeSolo extends true ? string : number | string),
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
  IsFreeSolo extends boolean = false,
>(
  props: ComboBoxProps<
    Value,
    IsMulti,
    IsSearchable,
    IsClearable,
    IsVirtualized,
    IsSingleLine,
    IsFreeSolo
  >
) => React.ReactElement | null = React.forwardRef(function ComboBox<
  Value extends (IsFreeSolo extends true ? string : number | string),
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
  IsFreeSolo extends boolean = false,
>(
  props: ComboBoxProps<
    Value,
    IsMulti,
    IsSearchable,
    IsClearable,
    IsVirtualized,
    IsSingleLine,
    IsFreeSolo
  >,
  ref: ComboBoxProps<
    Value,
    IsMulti,
    IsSearchable,
    IsClearable,
    IsVirtualized,
    IsSingleLine,
    IsFreeSolo
  >["ref"]
) {
  printErrors(props);

  const themeClass = useThemeClass();
  const densityMode = useDensityMode();
  const modalPortalContainer = useModalPortalContainer();

  type DefinedValue = IsMulti extends true
    ? Option<Value>[]
    : IsClearable extends true
      ? Option<Value> | null
      : Option<Value>;

  // Helper functions for casting the types for multi/single modes.
  const typeCast = React.useMemo(
    () => ({
      definedValue: (
        value:
          | ComboBoxProps<Value, IsMulti, IsSearchable, IsClearable>["value"]
          | never[]
          | null
      ) => value as DefinedValue,
      singleValue: (
        value: ComboBoxProps<Value, IsMulti, IsSearchable, IsClearable>["value"]
      ) => value as Option<Value>,
      multiValue: (
        value: ComboBoxProps<Value, IsMulti, IsSearchable, IsClearable>["value"]
      ) => value as Option<Value>[],
      inputOnBlur: (
        onBlur: (e: React.FocusEvent<HTMLInputElement, Element>) => void
      ) =>
        ((e: React.FocusEvent<HTMLInputElement, Element>) => onBlur(e)) as (
          e: IsSearchable extends true
            ? React.FocusEvent<HTMLInputElement>
            : React.FocusEvent<HTMLDivElement>
        ) => void,
      onChangeValue: (value: null | Option<Value> | Option<Value>[]) =>
        value as IsMulti extends true
          ? Option<Value>[]
          : IsClearable extends true
            ? Option<Value> | null
            : Option<Value>,
    }),
    []
  );

  const {
    searchable = true,
    className,
    clearable,
    clearLabel,
    disabled,
    defaultValue,
    endAdornment: endAdornmentProp,
    error,
    helperText,
    inputProps,
    label,
    loading,
    loadingLabel,
    menuPlacement = "auto",
    menuZIndex: zIndex = comboBoxMenuZIndex,
    multiple,
    menuProps,
    name,
    noOptionsLabel,
    onChange: onChangeProp,
    onInputChange: onInputChangeProp,
    options, // Exclude from rootProps.
    onBlur: onBlurProp,
    portalContainer, // Exclude from rootProps.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    inAsyncWrapper, // Exclude from rootProps.
    placeholder,
    readOnly,
    renderLabel, // Exclude from rootProps.
    renderListItem,
    renderInputs,
    removeLabel,
    required,
    searchHighlight,
    selectOnFocus,
    selectAllLabel = "",
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    selectAllOption, // Exclude from rootProps.
    singleLine,
    size = "md",
    startAdornment,
    virtualized,
    virtualizationConfig: virtualizationConfigProp = {},
    subgrid,
    value: valueProp,
    componentName = "BaseComboBox",
    inline,
    inlinePunctuationMark = ":",
    autoWidth,

    freeSolo, // Exclude from rootProps (passed via props spread to analyzeProps).
    onCreateOption,
    createOptionLabel,
    _open,
    ...rootProps
  } = props;

  const [value = typeCast.definedValue(multiple ? [] : null), onChange] =
    useControlled({
      value: valueProp,
      defaultValue,
      onChange: onChangeProp,
      componentName,
      stateVariableName: "value",
    });

  // Returns comma-separated display text for multi-select single-line mode.
  const getMultiSingleLineDisplay = React.useCallback(
    (val: ComboBoxProps<Value, IsMulti, IsSearchable, IsClearable>["value"]) =>
      multiple && singleLine && Array.isArray(val) && val.length > 0
        ? formatDisplayText(val)
        : "",
    [multiple, singleLine]
  );

  const labelId = useId();
  const [inputValue, setInputValue] = React.useState<string>(() => {
    if (searchable && !multiple && value)
      return typeCast.singleValue(value).label;
    if (searchable && multiple && singleLine)
      return getMultiSingleLineDisplay(value);
    return "";
  });

  const {
    displayValue,
    filteredOptions,
    hasSelection,
    hasSelectionNotDisabled,
    selectionStatus,
  } = React.useMemo(
    () =>
      analyzeProps(
        {
          ...props,
          value,
          searchable,
        },
        {
          inputValue,
        }
      ),
    [props, value, searchable, inputValue]
  );

  const highlightInputValue =
    multiple && singleLine && inputValue.includes(",")
      ? (inputValue.split(",").pop()?.trim() ?? "")
      : inputValue;

  const typeaheadListRef = React.useRef<Array<string | null>>([]);
  React.useMemo(() => {
    typeaheadListRef.current = filteredOptions.map(option =>
      "divider" in option ||
      "selectAll" in option ||
      "freeSoloAdd" in option ||
      option.disabled
        ? null
        : option.label
    );
  }, [filteredOptions]);

  const selectedIndex = React.useMemo(() => {
    if (!value || multiple) return null;
    const singleValue = typeCast.singleValue(value);
    const idx = filteredOptions.findIndex(
      option => "value" in option && option.value === singleValue.value
    );
    return idx >= 0 ? idx : null;
  }, [value, multiple, filteredOptions, typeCast]);

  const [open, setOpen] = React.useState<boolean>(false);
  // Tracks whether the current blur was caused by Tab key, so onInputBlur can process
  // even when the open state hasn't updated yet (React batched state).
  const tabBlurRef = React.useRef(false);
  const hasError = Boolean(error);
  const errorContent = typeof error === "boolean" ? null : error;
  const helperTextContent = errorContent || helperText;
  const showTextInErrorState = Boolean(errorContent);
  const helperTextId = useId();
  const listContainerRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLDivElement>(null);
  const controlRef = React.useRef<HTMLDivElement>(null);
  const inputContainerRef = React.useRef<HTMLDivElement>(null);
  const startAdornmentRef = React.useRef<SVGSVGElement>(null);
  const pendingSelectRef = React.useRef(false);
  // Set by a chip removal that empties the selection; read by the layout
  // effect below.
  const pendingFieldFocusRef = React.useRef(false);
  const indicatorsContainerRef = React.useRef<HTMLDivElement>(null);
  const clearButtonRef = React.useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const clear = React.useCallback(() => {
    if (hasSelection) {
      onChange(
        typeCast.onChangeValue(
          multiple
            ? typeCast.multiValue(value).filter(value => value.disabled)
            : null
        )
      );
    }
    if (inputValue) {
      setInputValue("");
      onInputChangeProp?.("", "userClear");
    }
  }, [
    hasSelection,
    inputValue,
    multiple,
    onChange,
    onInputChangeProp,
    typeCast,
    value,
  ]);

  let endAdornment = endAdornmentProp;
  if (loading) {
    endAdornment = (
      <IndicatorCircular aria-hidden max={100} role="progressbar" />
    );
  } else if (clearable && !readOnly) {
    endAdornment =
      !disabled && ((hasSelection && hasSelectionNotDisabled) || inputValue) ? (
        <XButton
          onClick={clear}
          aria-label={clearLabel}
          data-testid="combobox-clear"
          variant="solid"
          size={size === "sm" ? "xs" : "sm"}
          ref={clearButtonRef}
        />
      ) : undefined;
  } else if (endAdornment) {
    endAdornment = overrideProps(
      endAdornment,
      adornmentProps(
        endAdornment,
        {
          _sizeVar: {
            lg: themeVars.input.icon.lg,
            md: themeVars.input.icon.md,
            sm: themeVars.input.icon.sm,
          }[size],
        },
        undefined,
        disabled
      )
    );
  }

  const {
    context: floatingContext,
    currentMenuPlacement,
    floatingStyles,
    getFloatingProps,
    getItemProps: getFloatingItemProps,
    getReferenceProps: getFloatingRefProps,
    hasEnoughSpaceOnBottom,
    listRefs,
    refs: floatingRefs,
  } = useFloatingList<Value, IsMulti, IsSearchable, IsClearable, IsVirtualized>(
    {
      activeIndex,
      buttonRef,
      controlRef,
      indicatorsContainerRef,
      listContainerRef,
      menuPlacement,
      menuStyle: menuProps?.style,
      multiple,
      open,
      readOnly,
      searchable,
      setActiveIndex,
      setOpen,
      size,
      startAdornmentRef,
      value,
      inputContainerRef,
      virtualized,
      inline,
      singleLine,
      autoWidth,
      typeaheadListRef,
      selectedIndex,
    }
  );

  const createOption = (text: string): Option<Value> => {
    const trimmed = text.trim();
    if (onCreateOption) return onCreateOption(trimmed);
    return { value: trimmed as Value, label: trimmed };
  };

  const isDuplicateFreeSoloValue = (text: string): boolean =>
    isFreeSoloDuplicate(text, props.options, value, !!multiple);

  const onFreeSoloAdd = (addOption: ComboBoxFreeSoloAddOption) => {
    onItemClick(createOption(addOption.label));
  };

  const toggleMenu = () => {
    if (!readOnly) setOpen(!open);
  };

  // Handler for clicking/pressing list item.
  const onItemClick = (option: Option<Value>, remove?: boolean) => {
    if (multiple) {
      const hasValue =
        typeCast
          .multiValue(value)
          .findIndex(({ value }) => value === option.value) !== -1;
      if (hasValue || remove) {
        onChange(
          typeCast.onChangeValue(
            typeCast
              .multiValue(value)
              .filter(({ value }) => value !== option.value)
          )
        );
      } else {
        onChange(
          typeCast.onChangeValue([...typeCast.multiValue(value), option])
        );
      }
      if (searchable) {
        if (singleLine) {
          // Update the comma-separated display to reflect the new selection,
          // with a trailing ", " to invite further search input.
          const newValues =
            hasValue || remove
              ? typeCast
                  .multiValue(value)
                  .filter(({ value }) => value !== option.value)
              : [...typeCast.multiValue(value), option];
          const newDisplay =
            newValues.length > 0 ? formatDisplayText(newValues) + ", " : "";
          setInputValue(newDisplay);
          if (onInputChangeProp) onInputChangeProp(newDisplay, "itemClick");
        } else {
          setInputValue("");
          if (onInputChangeProp) onInputChangeProp("", "itemClick");
        }
      }
    } else if (
      !value ||
      typeCast.singleValue(value).value !== option.value // Don't call `onChange` if it was already selected.
    ) {
      onChange(typeCast.onChangeValue(option));
    }

    if (!multiple) {
      setInputValue(option.label);
      setActiveIndex(null);
      setOpen(false);
    }
    floatingRefs.domReference.current?.focus();
  };

  const onSelectAllClick = () => {
    if (selectionStatus === "all") {
      clear();
    } else {
      const allOptions = filteredOptions.filter(
        o =>
          "value" in o &&
          (!o.disabled ||
            (value &&
              typeCast
                .multiValue(value)
                .find(({ value }) => value === o.value)))
      ) as Option<Value>[]; // Filter out dividers, "select all" and unselected disabled items;
      onChange(typeCast.onChangeValue(allOptions));
    }
  };

  const clearActiveIndexIfSet = () => {
    if (activeIndex !== null) {
      setActiveIndex(null);
    }
  };

  const prevValue = usePreviousValue(value);

  React.useEffect(() => {
    const singleSelectValueCleared = !value && prevValue;
    const multiSelectValueCleared =
      multiple &&
      prevValue &&
      typeCast.multiValue(prevValue).length &&
      !typeCast.multiValue(value).length;
    if (inputValue && (singleSelectValueCleared || multiSelectValueCleared)) {
      // Clear search text if value prop was cleared.
      setInputValue("");
      onInputChangeProp?.("", "valueClear");
    } else if (searchable && value && !multiple) {
      const labelChanged =
        !prevValue ||
        (prevValue &&
          typeCast.singleValue(prevValue).label !==
            typeCast.singleValue(value).label);
      if (labelChanged) {
        // Update the input value for searchable single-select if value prop was changed.
        const newValue = typeCast.singleValue(value).label;
        setInputValue(newValue);
        onInputChangeProp?.(newValue, "valueChange");
      }
    } else if (searchable && multiple && singleLine && !open) {
      // Update the input value for searchable multi-select single-line when value changes and menu is closed.
      const newDisplay = getMultiSingleLineDisplay(value);
      if (inputValue !== newDisplay) {
        setInputValue(newDisplay);
        // A Tab keydown closes the list before focus moves, so this effect,
        // not the blur handler, restores the text when tabbing out. It reports
        // "valueChange" there too: released behavior consumers may rely on.
        onInputChangeProp?.(newDisplay, "valueChange");
      }
    }
  }, [
    disabled,
    getMultiSingleLineDisplay,
    inputValue,
    multiple,
    onInputChangeProp,
    open,
    prevValue,
    searchable,
    singleLine,
    typeCast,
    value,
  ]);

  // Clear value if disabled and clearable.
  React.useEffect(() => {
    if (disabled && clearable) {
      if (multiple && Array.isArray(value) && value.length) {
        onChange(typeCast.onChangeValue([]));
      } else if (!multiple && value) {
        onChange(typeCast.onChangeValue(null));
      }
    }
  }, [clearable, disabled, multiple, onChange, value, typeCast]);

  // TanStack Virtual config
  const virtualizationConfig: ComboBoxProps<Value>["virtualizationConfig"] = {
    mode: "fixed",
    overscan: 10,
    estimatedHeight: estimateListItemHeight({
      size,
      multiple,
      densityMode,
    }),
    ...virtualizationConfigProp,
  };
  const count = filteredOptions.length;
  const virtualizer = useVirtualizer({
    count,
    getItemKey: index =>
      "divider" in filteredOptions[index]
        ? `divider-${index}`
        : "selectAll" in filteredOptions[index]
          ? `selectAll-${index}`
          : "freeSoloAdd" in filteredOptions[index]
            ? `freeSoloAdd-${index}`
            : filteredOptions[index].value,
    getScrollElement: (): HTMLElement | null => listContainerRef.current,
    estimateSize: () => virtualizationConfig.estimatedHeight!,
    enabled: virtualized,
    overscan: virtualizationConfig.overscan,
  });

  // Key event handlers
  const onKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "Escape":
        if (open && !searchable) setOpen(false); // Close menu from escape like in Combobox (the Floating UI control hook seems to work properly only with <input />).
        break;
      case "Enter":
        if (
          e.target !== inputContainerRef.current &&
          e.target !== floatingRefs.domReference.current
        ) {
          break; // Enter was pressed for example when Chip XButton was focused so we don't want to open menu.
        }
        if (activeIndex != null && filteredOptions[activeIndex]) {
          e.preventDefault(); // Prevent form submit like in native <select />.
          if ("freeSoloAdd" in filteredOptions[activeIndex]) {
            onFreeSoloAdd(filteredOptions[activeIndex]);
          } else if (
            "value" in filteredOptions[activeIndex] &&
            !filteredOptions[activeIndex].disabled
          ) {
            onItemClick(filteredOptions[activeIndex]);
          } else if ("selectAll" in filteredOptions[activeIndex]) {
            onSelectAllClick();
          }
        }
        if (searchable) break; // In Select we want ENTER to open the list like in the native equivalent so we only break for Combobox.
      // eslint-disable-next-line no-fallthrough
      case "Space":
      case " ":
        if (
          e.target !== inputContainerRef.current &&
          e.target !== floatingRefs.domReference.current
        ) {
          break; // Space was pressed for example when Chip XButton was focused so we don't want to open menu.
        }
      // eslint-disable-next-line no-fallthrough
      case "ArrowDown":
        if (virtualized && activeIndex === count - 1) {
          virtualizer.scrollToIndex(0);
          setActiveIndex(0);
        }
        if (!searchable && !open && !readOnly) {
          // Open menu from arrow down like in Combobox (the Floating UI control hook seems to work properly only with <input />).
          setOpen(true);
        }
        break;
      case "Tab":
        tabBlurRef.current = true;
        setOpen(false);
        break;
      case "Backspace":
        if (
          !inputValue &&
          multiple &&
          !singleLine &&
          value &&
          !readOnly &&
          typeCast.multiValue(value).length
        ) {
          const chips = typeCast.multiValue(value);
          const disabled = chips[chips.length - 1].disabled;
          if (!disabled) {
            // Remove last Chip with backspace key when input is empty and Chip is not disabled.
            onChange(
              typeCast.onChangeValue(typeCast.multiValue(value).slice(0, -1))
            );
          }
        }
        break;
      // List looping in virtualized mode:
      case "ArrowUp":
        if (virtualized && activeIndex === 0) {
          virtualizer.scrollToIndex(count - 1);
          setActiveIndex(count - 1);

          // Virtualizer doesn't scroll exactly to the bottom, it scrolls to the item, but it has padding below it, so we need this fix:
          if (!listContainerRef.current) break;
          setTimeout(() => {
            listContainerRef.current?.scrollTo(
              0,
              listContainerRef.current?.scrollHeight
            );
          }, 0);
        }
        break;
    }
  };

  const syncSelectionsFromInput = React.useCallback(
    (text: string): Option<Value>[] | null => {
      const rawOptions = (options as Option<Value>[]).filter(
        (o): o is Option<Value> => "value" in o && !("divider" in o)
      );
      const next = resolveSingleLineSelection(
        text,
        rawOptions,
        typeCast.multiValue(value)
      );
      if (next) onChange(typeCast.onChangeValue(next));
      return next;
    },
    [onChange, options, typeCast, value]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    pendingSelectRef.current = false;
    const newInputValue = e.target.value;
    if (onInputChangeProp) onInputChangeProp(newInputValue, "userInput");
    setInputValue(newInputValue);
    if (searchable && !open) {
      setOpen(true);
    }
    if (searchable && newInputValue) {
      setActiveIndex(0);
    }

    // In singleLine multi-select, parse comma segments to keep value state in sync
    // as the user types, pastes, or clears the input.
    if (singleLine && multiple && searchable) {
      const currentValues = typeCast.multiValue(value);
      if (newInputValue === "" && currentValues.length > 0) {
        const disabledSelections = currentValues.filter(v => v.disabled);
        onChange(typeCast.onChangeValue(disabledSelections));
      } else if (newInputValue.includes(",")) {
        syncSelectionsFromInput(newInputValue);
      }
    }
  };

  // Restore selected option label to input field when losing focus. In multi-select variant clear the search text.
  // When freeSolo is enabled, create a custom option from the input text instead of restoring/clearing.
  const onInputBlur = (
    e: IsSearchable extends true
      ? React.FocusEvent<HTMLInputElement>
      : React.FocusEvent<HTMLDivElement>
  ) => {
    pendingSelectRef.current = false;
    const isTabBlur = tabBlurRef.current;
    tabBlurRef.current = false;
    if (!searchable || (open && !isTabBlur)) return; // TODO: Also make it work when list is opened, somehow detect focus was lost because of clicking the list. We can't clear the value when clicking the list because then no selection will be shown in single-select mode.
    if (multiple) {
      // freeSolo: create a custom option from unmatched input text on blur.
      if (
        freeSolo &&
        inputValue.trim() !== "" &&
        !isDuplicateFreeSoloValue(inputValue)
      ) {
        const newOption = createOption(inputValue);
        onChange(
          typeCast.onChangeValue([...typeCast.multiValue(value), newOption])
        );
      }
      // In singleLine mode, parse the input text to update selections before restoring display.
      if (singleLine) {
        const matched = syncSelectionsFromInput(inputValue);
        if (matched !== null) {
          // Use the new matched values for the restored display.
          const newDisplay =
            matched.length > 0 ? formatDisplayText(matched) : "";
          if (onInputChangeProp) onInputChangeProp(newDisplay, "inputRestore");
          return setInputValue(newDisplay);
        }
      }

      const restoredMultiLabel = singleLine
        ? getMultiSingleLineDisplay(value)
        : "";
      if (inputValue !== restoredMultiLabel) {
        if (onInputChangeProp)
          onInputChangeProp(restoredMultiLabel, "inputRestore");
      }
      return setInputValue(restoredMultiLabel);
    }
    if (inputProps?.onBlur) typeCast.inputOnBlur(inputProps.onBlur)(e);
    const restoredLabel = value ? typeCast.singleValue(value).label : "";
    if (freeSolo && inputValue.trim() !== "") {
      if (
        inputValue !== restoredLabel &&
        !isDuplicateFreeSoloValue(inputValue)
      ) {
        const newOption = createOption(inputValue);
        onChange(typeCast.onChangeValue(newOption));
        setInputValue(newOption.label);
        if (onInputChangeProp)
          onInputChangeProp(newOption.label, "inputRestore");
        return;
      }
    }
    if (inputValue !== restoredLabel) {
      if (onInputChangeProp) onInputChangeProp(restoredLabel, "inputRestore");
    }
    return setInputValue(restoredLabel);
  };

  // Close list and clear its focus state if disabled.
  React.useEffect(() => {
    if (disabled && (open || activeIndex !== null)) {
      setOpen(false);
      setActiveIndex(null);
    }
  }, [open, disabled, activeIndex]);

  // Close list if changing to read-only.
  React.useEffect(() => {
    if (readOnly) {
      setOpen(false);
    }
  }, [readOnly]);

  // Refocus input after opening list.
  React.useEffect(() => {
    if (open && document.activeElement !== floatingRefs.domReference.current)
      floatingRefs.domReference.current?.focus();
  }, [open, floatingRefs.domReference]);

  // Re-apply text selection after each render while pending, since React
  // re-renders (from Floating UI positioning, etc.) reset the selection.

  React.useLayoutEffect(() => {
    if (pendingSelectRef.current && open) {
      (floatingRefs.domReference.current as HTMLInputElement | null)?.select();
    }
  });

  // Emptying the selection unmounts the `ChipGroup` that its own fallback just
  // focused, dropping focus to the body. Restore it here and not in `onRemove`:
  // `ChipGroup` moves focus after the handler, so an earlier focus would lose.
  React.useLayoutEffect(() => {
    if (!pendingFieldFocusRef.current) return;
    pendingFieldFocusRef.current = false;
    // Claim only the focus that was actually lost, so a consumer that moves
    // focus itself in `onChange` keeps it.
    const active = document.activeElement;
    if (!active || active === document.body) {
      floatingRefs.domReference.current?.focus();
    }
  });

  const autoWidthValueRef = React.useRef<number | null>(null);
  const [measurementMode, setMeasurementMode] = React.useState(false);

  const measurementOptions = React.useMemo(() => {
    if (!autoWidth) return [];

    if (renderListItem) return [];

    const realOptions = filteredOptions.filter(o => "value" in o);
    if (!realOptions.length) return [];

    const widestOption = realOptions.reduce((widest, current) =>
      current.label.length > widest.label.length ? current : widest
    );
    return widestOption ? [widestOption] : [];
  }, [autoWidth, filteredOptions, renderListItem]);

  React.useEffect(() => {
    if (
      autoWidth &&
      autoWidthValueRef.current === null &&
      !open &&
      !measurementMode
    ) {
      setMeasurementMode(true);
    }
  }, [autoWidth, open, measurementMode]);

  React.useEffect(() => {
    if (!autoWidth || !controlRef.current) return;

    if (autoWidthValueRef.current !== null) {
      controlRef.current.style.width = `${autoWidthValueRef.current}px`;
      return;
    }

    if ((!open && !measurementMode) || !listContainerRef.current) {
      return;
    }

    const calculateTotalWidth = (menuWidth: number) => {
      const dropdownButtonWidth =
        buttonRef.current?.getBoundingClientRect().width || 0;
      const startAdornmentWidth =
        startAdornmentRef.current?.getBoundingClientRect().width || 0;
      const clearButtonWidth =
        clearButtonRef.current?.getBoundingClientRect().width || 0;
      const indicatorsWidth =
        indicatorsContainerRef.current?.getBoundingClientRect().width || 0;
      const endWidth = measurementMode ? clearButtonWidth : indicatorsWidth;

      return menuWidth + dropdownButtonWidth + startAdornmentWidth + endWidth;
    };

    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        if (entry.target === listContainerRef.current && controlRef.current) {
          const menuWidth =
            listContainerRef.current.getBoundingClientRect().width;
          if (menuWidth > 0) {
            const totalWidth = calculateTotalWidth(menuWidth);
            autoWidthValueRef.current = totalWidth;
            controlRef.current.style.width = `${totalWidth}px`;
            if (measurementMode) {
              setMeasurementMode(false);
            }
          }
        }
      }
    });

    if (listContainerRef.current) {
      resizeObserver.observe(listContainerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [autoWidth, open, measurementMode]);

  React.useEffect(() => {
    if (!autoWidth) {
      autoWidthValueRef.current = null;
      setMeasurementMode(false);
      if (controlRef.current) {
        controlRef.current.style.width = "";
      }
    }
  }, [autoWidth]);

  const hasEndAdornmentPropElement = Boolean(endAdornmentProp);
  const hasStartAdornmentElement = Boolean(startAdornment);
  const prevHasEndAdornmentProp = usePreviousValue(hasEndAdornmentPropElement);
  const prevHasStartAdornment = usePreviousValue(hasStartAdornmentElement);
  const prevClearable = usePreviousValue(clearable);

  React.useEffect(() => {
    if (
      autoWidth &&
      autoWidthValueRef.current !== null &&
      (hasEndAdornmentPropElement !== prevHasEndAdornmentProp ||
        hasStartAdornmentElement !== prevHasStartAdornment ||
        clearable !== prevClearable)
    ) {
      autoWidthValueRef.current = null;
      if (controlRef.current) {
        controlRef.current.style.width = "";
      }
      if (!open) {
        setMeasurementMode(true);
      }
    }
  }, [
    autoWidth,
    hasEndAdornmentPropElement,
    hasStartAdornmentElement,
    prevHasEndAdornmentProp,
    prevHasStartAdornment,
    clearable,
    prevClearable,
    open,
  ]);

  // For Select.
  const mergedInputContainerFloatingRef = useMergeRefs([
    inputContainerRef,
    floatingRefs.setReference,
  ]);

  const mergedListContainerRef = useMergeRefs([
    listContainerRef,
    menuProps?.ref,
  ]);

  // Mimic native <select> onBlur and don't call it if root div focus is lost because of a children got focused.
  // Only call when the whole component loses focus.
  const onBlur = (e: React.FocusEvent<HTMLDivElement, Element>) => {
    if (
      onBlurProp &&
      ((!e.relatedTarget && e.target === inputContainerRef.current) ||
        ((!listContainerRef.current ||
          e.relatedTarget !== listContainerRef.current) &&
          !e.relatedTarget?.closest(`.${styles.inputContainer}`)))
    ) {
      onBlurProp(e);
      setOpen(false);
    }
  };

  return (
    <div
      className={cx(
        subgrid ? baseFieldStyles.subgrid : baseFieldStyles.flex,
        styles.root({ inline: Boolean(inline) }),
        className
      )}
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      ref={ref}
      {...rootProps}
      onBlur={onBlur}
      {...getDisabledClickHandlers<HTMLDivElement>(disabled)}
    >
      {label && (
        <Label
          className={cx(
            baseFieldStyles.labelRow({ inline: Boolean(inline) }),
            styles.label
          )}
          id={labelId}
          required={required}
          variant={inline ? "uiMD" : undefined}
        >
          {label}
          {inline && inlinePunctuationMark}
        </Label>
      )}
      {name ? (
        renderInputs ? (
          renderInputs(value)
        ) : (
          <ComboBoxFormInputs value={value} isMulti={multiple} name={name} />
        )
      ) : null}
      <div
        className={styles.field({
          size,
          hasError,
          searchable: searchable,
          multiple,
          readOnlyWithSelection: !!(readOnly && value) || undefined,
          autoWidth,
        })}
        data-open={open}
        ref={controlRef}
        onMouseDown={e => {
          // Can be an SVGElement or a nested <path>, so narrow before .closest.
          const target = e.target instanceof Element ? e.target : null;
          // A nested control owns its own press. The searchable field's <input>
          // is deliberately excluded, pressing it must still open the menu.
          const isNestedControl = Boolean(
            target?.closest('button, [role="button"], a[href]')
          );
          if (
            !isNestedControl &&
            (e.target === controlRef.current ||
              e.target === startAdornmentRef.current ||
              e.target === inputContainerRef.current ||
              e.target === floatingRefs.domReference.current ||
              // The selection region: chips, `renderLabel`, the value text.
              (target !== null &&
                !!inputContainerRef.current?.contains(target)))
          ) {
            if (searchable && !readOnly) {
              if (
                selectOnFocus &&
                document.activeElement !== floatingRefs.domReference.current
              ) {
                pendingSelectRef.current = true;
                // Prevent the browser's cursor-placement on mouseup so
                // the useLayoutEffect select() isn't fought by the browser.
                e.preventDefault();
              }
              setOpen(true);
            } else {
              toggleMenu();
            }
          }
          if (e.target !== floatingRefs.reference.current) {
            e.preventDefault();
          }
          floatingRefs.domReference.current?.focus();
        }}
        {...getDisabledClickHandlers(disabled)}
      >
        <>
          {startAdornment &&
            overrideProps(startAdornment, {
              ...adornmentProps(
                startAdornment,
                {
                  _sizeVar: {
                    lg: themeVars.input.icon.lg,
                    md: themeVars.input.icon.md,
                    sm: themeVars.input.icon.sm,
                  }[size],
                },
                undefined,
                disabled
              ),
              className: styles.startAdornment({ size }),
              ref: startAdornmentRef,
            })}
          <div
            {...(searchable
              ? {
                  className: cx(
                    styles.inputContainer,
                    singleLine && styles.singleLine
                  ),
                  ref: inputContainerRef,
                }
              : getFloatingRefProps({
                  ...inputProps,
                  tabIndex: disabled ? undefined : 0,
                  ref: mergedInputContainerFloatingRef,
                  onKeyDown,
                  onBlur: onInputBlur,
                  disabled,
                  "aria-labelledby": label
                    ? labelId
                    : inputProps?.["aria-labelledby"],
                  "aria-describedby": [
                    helperTextContent && helperTextId,
                    inputProps?.["aria-describedby"],
                  ]
                    .filter(Boolean)
                    .join(" "),
                  "aria-autocomplete": "none",
                  className: cx(
                    styles.inputContainer,
                    styles.selectInputClass,
                    singleLine && styles.singleLine,
                    inputProps?.className
                  ),
                }))}
          >
            {multiple &&
              !singleLine &&
              (() => {
                const sortedValues = [...typeCast.multiValue(value)].sort(
                  (a, b) => (b.disabled ? 1 : 0) - (a.disabled ? 1 : 0)
                );
                const items = sortedValues.map(option => {
                  if (!searchable && renderLabel) {
                    // @ts-ignore
                    return renderLabel(option, () => onItemClick(option, true));
                  } else {
                    const { label, value } = option;
                    return (
                      <Chip
                        key={value}
                        disabled={option.disabled}
                        label={label}
                        removeLabel={`${label}, ${removeLabel}`}
                        onRemove={
                          readOnly
                            ? undefined
                            : e => {
                                e.stopPropagation();
                                pendingFieldFocusRef.current =
                                  sortedValues.length === 1;
                                onItemClick(option, true);
                              }
                        }
                      />
                    );
                  }
                });
                if (renderLabel) {
                  return items;
                } else if (items.length) {
                  return (
                    <ChipGroup disabled={disabled} size={size}>
                      {
                        items as React.ReactElement<
                          React.ComponentProps<typeof Chip>
                        >[]
                      }
                    </ChipGroup>
                  );
                } else {
                  return null;
                }
              })()}
            {searchable ? (
              <ComboBoxInput
                {...getFloatingRefProps({
                  ...inputProps,
                  "aria-labelledby": label
                    ? labelId
                    : inputProps?.["aria-labelledby"],
                  "aria-describedby": [
                    helperTextContent && helperTextId,
                    inputProps?.["aria-describedby"],
                  ]
                    .filter(Boolean)
                    .join(" "),
                  ref: floatingRefs.setReference,
                  value: displayValue as string, // Inferred type not working for some reason.
                  onKeyDown,
                  onChange: onInputChange,
                  onBlur: onInputBlur,
                  disabled,
                  placeholder: !hasSelection ? placeholder : undefined, // we don't want to display placeholder for the input in multi-select mode after a selection is made
                  readOnly: !!(!searchable || readOnly),
                  ...(readOnly
                    ? {
                        "aria-haspopup": undefined,
                        role: undefined,
                      }
                    : {}),
                })}
              />
            ) : !multiple || singleLine || !hasSelection ? (
              <ComboBoxText {...{ placeholder, size }}>
                {displayValue}
              </ComboBoxText>
            ) : null}
          </div>
          {(error === true || endAdornment) && (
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
              className={styles.indicatorsContainer}
              ref={indicatorsContainerRef}
            >
              {error === true && (
                <ExclamationTriangleFilledIcon
                  _sizeVar={themeVars.input.icon.error.sm}
                  color="critical"
                />
              )}
              {endAdornment}
            </Stack>
          )}
          <ComboBoxButton
            {...{
              disabled,
              readOnly,
              open,
              ref: buttonRef,
              onPress: toggleMenu,
              menuPlacement: currentMenuPlacement,
            }}
          />
        </>
      </div>
      <FloatingPortal
        key={modalPortalContainer ? "modal" : "body"}
        root={portalContainer ?? modalPortalContainer ?? undefined}
      >
        {measurementMode && (
          <>
            <div
              aria-hidden={true}
              data-prevent-modal-close={true}
              ref={floatingRefs.setFloating}
              className={cx(
                themeClass,
                menuStyles.menuClip({
                  size: inline ? "md" : size,
                  fieldBased: true,
                }),
                styles.popup
              )}
              style={{
                opacity: 0,
                pointerEvents: "none",
                zIndex: -1,
              }}
            >
              <div
                ref={mergedListContainerRef}
                style={listboxStyle(menuProps?.style)}
                className={cx(
                  menuStyles.menu({
                    size: inline ? "md" : size,
                    fieldBased: true,
                  }),
                  menuStyles.menuSection({
                    size: inline ? "md" : size,
                    fieldBased: true,
                  }),
                  menuProps?.className
                )}
              >
                {clearable && (
                  <XButton
                    aria-hidden={true}
                    aria-label={clearLabel}
                    variant="solid"
                    size={size === "sm" ? "xs" : "sm"}
                    ref={clearButtonRef}
                    style={{
                      position: "absolute",
                      visibility: "hidden",
                      pointerEvents: "none",
                    }}
                  />
                )}
                <ComboBoxListItemContainer
                  {...{
                    activeIndex,
                    hasSelection: true,
                    renderListItem,
                    multiple,
                    searchHighlight:
                      searchHighlight &&
                      !(
                        !multiple &&
                        value &&
                        typeCast.singleValue(value).label === displayValue
                      ),
                    inputValue: highlightInputValue,
                    virtualizer: false,
                  }}
                >
                  {measurementOptions.map((option, index) => (
                    <ComboBoxItem
                      index={index}
                      selected={true}
                      id={`combobox-item-${option.value}`}
                      {...option}
                      key={option.value}
                    />
                  ))}
                </ComboBoxListItemContainer>
              </div>
            </div>
          </>
        )}
        {(open || _open) && (
          <FloatingFocusManager
            context={floatingContext}
            initialFocus={-1}
            visuallyHiddenDismiss // TODO: test that this works (it should add a dismiss button for screen readers)
          >
            <div
              data-prevent-modal-close={true}
              ref={floatingRefs.setFloating}
              className={cx(
                themeClass,
                menuStyles.menuClip({
                  size: inline ? "md" : size,
                  fieldBased: true,
                }),
                styles.popup
              )}
              style={{
                opacity:
                  menuPlacement === "auto" && hasEnoughSpaceOnBottom === null
                    ? 0
                    : undefined, // Hide menu before measurements are done.
                ...floatingStyles,
                ...(virtualized && { height: "100%" }),
                zIndex,
                display:
                  !noOptionsLabel &&
                  (!loading || loadingLabel) &&
                  !filteredOptions.length
                    ? "none"
                    : undefined,
              }}
            >
              <div
                {...getFloatingProps({
                  "aria-multiselectable": multiple || undefined,
                  ...menuProps,
                  ref: mergedListContainerRef,
                  className: cx(
                    menuStyles.menu({
                      size: inline ? "md" : size,
                      fieldBased: true,
                    }),
                    menuStyles.menuSection({
                      size: inline ? "md" : size,
                      fieldBased: true,
                    }),
                    styles.listbox,
                    menuProps?.className
                  ),
                  style: {
                    // This key overwrites `...menuProps` above, so fold the
                    // consumer's styles back in, first, since the virtualized
                    // scroller's containment below cannot be given up. Their
                    // box sizing sizes the wrapper, which the listbox fills.
                    ...listboxStyle(menuProps?.style),
                    // Inline, so a consumer class cannot override the width or
                    // max-height the wrapper sets for the listbox to fill.
                    width: "100%",
                    maxHeight: "none",
                    ...(virtualized && {
                      contain: "strict",
                      height: "100%",
                    }),
                  },
                })}
              >
                {loading ? (
                  <Text
                    variant="uiMD"
                    className={menuStyles.menuItem({ infoMessage: true })}
                  >
                    {loadingLabel}
                  </Text>
                ) : noOptionsLabel && !filteredOptions.length ? (
                  <Text
                    variant="uiMD"
                    className={menuStyles.menuItem({ infoMessage: true })}
                  >
                    {noOptionsLabel}
                  </Text>
                ) : (
                  <ComboBoxListItemContainer
                    {...{
                      activeIndex,
                      hasSelection,
                      renderListItem,
                      multiple,
                      searchHighlight:
                        searchHighlight &&
                        !(
                          !multiple &&
                          value &&
                          typeCast.singleValue(value).label === displayValue
                        ),
                      inputValue: highlightInputValue,
                      virtualizer: virtualized ? virtualizer : false,
                    }}
                  >
                    {virtualized
                      ? virtualizer
                          .getVirtualItems()
                          .map(({ index, ...row }) => {
                            const option = filteredOptions[index];
                            if ("divider" in option) return null; // Divider option not supported in virtualized mode.
                            if ("selectAll" in option) return null; // Select all option not supported in virtualized mode, because it's only for multi-select mode Select and browser would probably freeze if so many Tags were added.
                            if ("freeSoloAdd" in option) {
                              const freeSoloVirtualizationProps =
                                getFloatingItemProps({
                                  key: `${row.key}`,
                                  style: {
                                    transform: `translateY(${row.start - virtualizer.options.scrollMargin}px)`,
                                  },
                                  ref(node) {
                                    listRefs.current[index] = node;
                                    if (virtualizationConfig.mode === "dynamic")
                                      virtualizer.measureElement(node);
                                  },
                                  onClick() {
                                    onFreeSoloAdd(option);
                                  },
                                  onMouseMove() {
                                    clearActiveIndexIfSet();
                                  },
                                });
                              return (
                                <ComboBoxItem
                                  index={index}
                                  selected={false}
                                  id={`${labelId}-freeSoloAdd`}
                                  value="combobox-item-freeSoloAdd"
                                  label={option.label}
                                  freeSoloAdd
                                  createOptionLabel={createOptionLabel}
                                  {...freeSoloVirtualizationProps}
                                  key={`${row.key}`}
                                />
                              );
                            }
                            const virtualizationProps = getFloatingItemProps({
                              key: `${row.key}`,
                              style: {
                                transform: `translateY(${row.start - virtualizer.options.scrollMargin}px)`,
                              },
                              ref(node) {
                                listRefs.current[index] = node;
                                if (virtualizationConfig.mode === "dynamic")
                                  virtualizer.measureElement(node);
                              },
                              onClick() {
                                onItemClick(option);
                              },
                              onMouseMove() {
                                clearActiveIndexIfSet();
                              },
                            });
                            return (
                              <ComboBoxItem
                                index={index}
                                selected={isSelected(option, value)}
                                id={`combobox-item-${option.value}`}
                                {...option}
                                {...virtualizationProps}
                                key={`${row.key}`}
                              />
                            );
                          })
                      : filteredOptions.map((option, index) =>
                          "divider" in option ? (
                            <div
                              key={`divider-${index}`}
                              role="separator"
                              className={cx(
                                menuStyles.menuDivider,
                                styles.divider({ size: inline ? "md" : size })
                              )}
                            />
                          ) : "selectAll" in option ? (
                            <ComboBoxItem
                              index={index}
                              selected={selectionStatus === "all"}
                              indeterminate={selectionStatus === "some"}
                              id="combobox-item-selectAll"
                              value="combobox-item-selectAll"
                              label={selectAllLabel}
                              {...getFloatingItemProps({
                                key: `combobox-item-selectAll`,
                                ref(node) {
                                  listRefs.current[index] = node;
                                },
                                onClick() {
                                  onSelectAllClick();
                                },
                                onMouseMove() {
                                  clearActiveIndexIfSet();
                                },
                              })}
                              key="combobox-item-selectAll"
                            />
                          ) : "freeSoloAdd" in option ? (
                            <ComboBoxItem
                              index={index}
                              selected={false}
                              id={`${labelId}-freeSoloAdd`}
                              value="combobox-item-freeSoloAdd"
                              label={option.label}
                              freeSoloAdd
                              createOptionLabel={createOptionLabel}
                              {...getFloatingItemProps({
                                ref(node) {
                                  listRefs.current[index] = node;
                                },
                                onClick() {
                                  onFreeSoloAdd(option);
                                },
                                onMouseMove() {
                                  clearActiveIndexIfSet();
                                },
                              })}
                              key="combobox-item-freeSoloAdd"
                            />
                          ) : (
                            <ComboBoxItem
                              index={index}
                              selected={isSelected(option, value)}
                              id={`combobox-item-${option.value}`}
                              {...option}
                              {...getFloatingItemProps({
                                key: option.value,
                                ref(node) {
                                  listRefs.current[index] = node;
                                },
                                onClick() {
                                  onItemClick(option);
                                },
                                onMouseMove() {
                                  clearActiveIndexIfSet();
                                },
                              })}
                              key={option.value}
                            />
                          )
                        )}
                  </ComboBoxListItemContainer>
                )}
              </div>
            </div>
          </FloatingFocusManager>
        )}
      </FloatingPortal>
      {helperTextContent && (
        <HelperText
          id={helperTextId}
          className={baseFieldStyles.descriptionRow}
          error={showTextInErrorState}
          disabled={disabled}
        >
          {helperTextContent}
        </HelperText>
      )}
    </div>
  );
});

export type { ComboBoxProps, Option };
