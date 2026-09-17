import type React from "react";
import { type Props } from "../../internal/htmlProps";
import type { Variants } from "./1-ComboBox.css";

export type Option<Value extends number | string> = {
  /** Unique id used to identify this option within this menu. */
  value: Value;
  /** Label shown for the current value display inside the input field, and for the menu items if `content` is not provided. */
  label: string;
  disabled?: boolean;
};

export type ComboBoxDivider = {
  divider: true;
};

export type ComboBoxSelectAllOption = {
  selectAll: true;
};

export type ComboBoxFreeSoloAddOption = {
  freeSoloAdd: true;
  label: string;
};

export type ComboBoxProps<
  Value extends IsFreeSolo extends true ? string : number | string,
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
  IsFreeSolo extends boolean = false,
> = Props<
  "div",
  {
    /** List of available options. */
    options: IsVirtualized extends true
      ? Option<Value>[]
      : (Option<Value> | ComboBoxDivider)[];
    /** The label content. */
    label?: React.ReactNode;
    /** Label to show when input is empty. */
    placeholder?: string;
    /** The helper text content. */
    helperText?: React.ReactNode;
    /** If `true`, the label is displayed as required and the input element is required. */
    required?: boolean;
    /** If `true`, the component is disabled. */
    disabled?: boolean;
    /** If `true`, the component is in a read-only state. */
    readOnly?: boolean;
    /** Enable multi-select mode. */
    multiple?: IsMulti;
    /** Error message for the component in error state.
     * The error message will be rendered in place of the helper text.
     * If `true`, the component is displayed in error state without a message.
     * When `true` is used, no error text is rendered but `aria-describedby` can be used for external error labels via `inputProps`.
     * */
    error?: React.ReactNode;
    /** Called with the new option(s) when selection changes. */
    onChange?: NoInfer<
      (
        value: IsMulti extends true
          ? Option<Value>[]
          : IsClearable extends true
            ? Option<Value> | null
            : Option<Value>
      ) => void
    >;
    /** The currently selected option(s) for controlled mode. */
    value?: NoInfer<
      IsMulti extends true ? Option<Value>[] : Option<Value> | null
    >;
    /** Initially selected option(s) for uncontrolled mode. */
    defaultValue?: NoInfer<
      IsMulti extends true ? Option<Value>[] : Option<Value> | null
    >;
    /** Prefix for `input` element names if used inside a form. */
    name?: string;
    /** Overrides `endAdornment` with a clear button. */
    clearable?: IsClearable;
    /** Start adornment. */
    startAdornment?: React.ReactNode;
    /** End adornment. */
    endAdornment?: React.ReactNode;
    /** Highlight search query matches in the list. */
    searchHighlight?: boolean;
    /**
     * Makes the component searchable. Set to `false` if you are building a `Select`.
     * @default true
     */
    searchable?: IsSearchable;
    /** Prevents the multi-select variant from expanding vertically. Also changes the selection to be displayed as
     * a comma-separated list instead of Chips, so that more items fit inside the field.
     * Option labels must not contain commas when used in multi-select mode, as commas are used as delimiters.
     * @default false
     **/
    singleLine?: IsSingleLine;
    /**
     * Whether the field is a grid with a subgrid row template to align field elements.
     * @default false
     */
    subgrid?: boolean;
    /**
     * List position or list of allowed automatic positions.
     * @default "auto"
     */
    menuPlacement?:
      | "auto"
      | "bottom-start"
      | "bottom"
      | "top-start"
      | "top"
      | ("bottom-start" | "bottom" | "top-start" | "top")[];
    /** For adjusting z-index of the list popover.
     * @default 2147483647
     */
    menuZIndex?: number;
    /** Display loading spinner (in place of `endAdornment`) and `loadingLabel` text (for async wrappers only). */
    loading?: boolean;
    /** Text to display when `loading=true` (for async wrappers only). */
    loadingLabel?: string;
    /** Text to display when there's no options available. */
    noOptionsLabel?: React.ReactNode;
    /** Called when input text is changed. */
    onInputChange?: (
      value: string,
      reason:
        | "userInput"
        | "itemClick"
        | "userClear"
        | "valueClear"
        | "valueChange"
        | "inputRestore"
    ) => void;
    /**
     * Container element in which the overlay portal will be placed.
     * @default document.body
     */
    portalContainer?:
      | HTMLElement
      | null
      | React.MutableRefObject<HTMLElement | null>;
    /** This is used to enable some special logic needed for async wrappers. */
    inAsyncWrapper?: boolean;
    /** Label for multi-select mode items (`Chip`) remove button (for screen readers). */
    removeLabel?: string;
    /** Label for clear button for screen readers. */
    clearLabel?: string;
    /** Custom props for the underlying element with "combobox" role (`<input>` in `ComboBox` or `<div>` in `Select`). */
    inputProps?: React.ComponentPropsWithoutRef<
      IsSearchable extends true ? "input" : "div"
    >;
    /** Use virtualization (for very long lists). */
    virtualized?: IsVirtualized;
    /** Virtualization config. You need to adjust this if your list items will have unknown heights or all their labels will not fit on a single line.
     * @default { mode: "fixed", estimatedHeight: Automatic value calculated based on assumption of every item having short enough label to fit on a single line. }
     */
    virtualizationConfig?: {
      /**
       * Virtualization mode. Use "fixed" if you know all the list items will have the same height.
       * @default "fixed"
       */
      mode?: "fixed" | "dynamic";
      /** List item height when using fixed mode. Estimated largest height when using dynamic mode.
       * [See TanStack docs.](https://tanstack.com/virtual/latest/docs/api/virtualizer#estimatesize).
       * @default Automatic value calculated based on assumption of every item having short enough label to fit on a single line. */
      estimatedHeight?: number;
      /**
       * The number of items to render above and below the visible area. Increasing this number will increase the amount of time it takes to render the virtualizer, but might decrease the likelihood of seeing slow-rendering blank items at the top and bottom of the virtualizer when scrolling.
       * @default 10
       */
      overscan?: number;
    };
    /**
     * Component name to be used in console errors.
     * @default "BaseComboBox"
     */
    componentName?: string;
    /**
     * Inline mode for Select use cases.
     */
    inline?: boolean;
    /**
     * Punctuation to display after the label when in inline mode.
     * @default ":"
     */
    inlinePunctuationMark?: string;
    /**
     * Displays a "Select all" option as the first item.
     */
    selectAllOption?: boolean;
    /**
     * Label for "Select all" option.
     */
    selectAllLabel?: string;
    /**
     * Custom renderer for content of each list item in the list popup. Can be used for eg. having label + `Badge` or description texts (wrapped with `Stack`).
     * If you use this with virtualization and the content no longer fits in single line, you need to change its mode to "dynamic" in `virtualizationConfig`.
     */
    renderListItem?: (option: Option<Value>) => React.ReactNode;
    /**
     * Custom renderer for selection label(s) in the input field (not the list). Can be used for eg. having label + `Badge` (wrapped with `Stack`).
     * Only supported in non-searchable variants. The second argument `onRemove` is available in multi-select variant - you can use it for removing the item.
     */
    renderLabel?: IsSearchable extends true
      ? undefined
      : IsSingleLine extends true
        ? (options: Option<Value>[]) => React.ReactNode
        : (option: Option<Value>, onRemove?: () => void) => React.ReactNode;
    /**
     * Custom renderer for hidden `<input>` elements (form usage). Those are rendered when `name` prop is set. See `components/ComboBoxFormInputs.tsx` in this package for an example.
     */
    renderInputs?: (
      value: NoInfer<
        IsMulti extends true ? Option<Value>[] : Option<Value> | null
      >
    ) => React.ReactNode;
    /**
     * Custom props for menu container (for example to adjust its width).
     */
    menuProps?: React.ComponentPropsWithRef<"div">;
    /**
     * When `true`, selects all input text when the ComboBox receives focus via mouse click.
     * Only applies to searchable variants. Useful when the ComboBox has a pre-filled value
     * and users want to immediately type to replace it.
     * @default false
     */
    selectOnFocus?: boolean;
    /**
     * Makes the menu width auto-adjust to the widest list item, and syncs the input width to match.
     */
    autoWidth?: boolean;
    /**
     * When `true`, users can input custom values not in the predefined options list.
     * An "Add" menu item appears when the typed text doesn't match any existing option.
     * Requires `searchable` to be `true` (default).
     * @default false
     */
    freeSolo?: IsFreeSolo;
    /**
     * Called to create an `Option` from the user's custom input text.
     * If not provided, defaults to `{ value: inputValue, label: inputValue }`.
     * Only used when `freeSolo` is `true`.
     */
    onCreateOption?: (inputValue: string) => Option<Value>;
    /**
     * Label for the "Add" menu item action word. The input value is always appended in quotes.
     * Required when `freeSolo` is `true`.
     */
    createOptionLabel?: string;
    /**
     * @internal
     * Force the menu to be open (for testing purposes).
     */
    _open?: boolean;
  } & Variants
>;
