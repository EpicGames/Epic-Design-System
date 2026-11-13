import { DevConsole } from "../../../internal/devConsole";

const logger = new DevConsole();
import type { ComboBoxProps, Option } from "../ComboBox.types";

// Prints console errors about invalid prop combinations.
const printErrors: <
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
) => void = function printErrors<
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
) {
  const {
    clearable,
    clearLabel,
    createOptionLabel,
    freeSolo,
    inAsyncWrapper,
    inputProps,
    label,
    loading,
    loadingLabel,
    multiple,
    noOptionsLabel,
    onInputChange,
    placeholder,
    removeLabel,
    searchable,
    selectAllOption,
    selectAllLabel,
    singleLine,
    value,
    virtualized,
    componentName = "BaseComboBox",
    autoWidth,
    renderListItem,
  } = props;
  logger.setName(componentName); // Change logger name for this specific component for correct output.
  if (
    !label &&
    !inputProps?.["aria-labelledby"] &&
    !inputProps?.["aria-label"]
  ) {
    logger.error(
      "Please provide `aria-labelledby` or `aria-label` via `inputProps` if no `label` is given."
    );
  }
  if (inAsyncWrapper && (!loadingLabel || !noOptionsLabel || !onInputChange)) {
    logger.error(
      `You should have \`loadingLabel\`, \`onInputChange\` and \`noOptionsLabel\` props set when \`inAsyncWrapper=true\`.`
    );
  } else if (!inAsyncWrapper && (loadingLabel || loading !== undefined)) {
    logger.error(
      `The following props require \`inAsyncWrapper=true\`, because they are supposed to be used with async wrappers only: \`loading\` and \`loadingLabel\`.`
    );
  }
  if (selectAllOption) {
    if (!selectAllLabel)
      logger.error(
        `You should have \`selectAllLabel\` set when \`selectAllOption=true\`.`
      );
    if (!multiple)
      logger.error(
        `\`selectAllOption\` is only supported in multi-select mode.`
      );
    if (virtualized)
      logger.error(`\`selectAllOption\` is not supported in virtualized mode.`);
  }
  if (multiple && !singleLine && !removeLabel)
    logger.error(`Please provide \`removeLabel\` if \`multiple=true\`.`);
  if (
    !placeholder &&
    (clearable ||
      !value ||
      (multiple && (value as Option<Value>[]).length === 0))
  ) {
    logger.error(
      `Please provide \`placeholder\` if \`clearable=true\` or there is no pre-selected value.`
    );
  }
  if (clearable && !clearLabel) {
    logger.error(`Please provide \`clearLabel\` if \`clearable=true\`.`);
  }
  if (multiple && singleLine) {
    const options = (props as { options?: Option<Value>[] }).options;
    if (options?.some(o => "label" in o && o.label.includes(","))) {
      logger.warn(
        `Some option labels contain a comma. With \`singleLine\` and \`multiple\`, typed or pasted text is split on every comma, so typing or pasting such a label cannot select it.`
      );
    }
  }
  if (autoWidth && renderListItem) {
    logger.error(
      "`autoWidth` with `renderListItem` may produce unexpected results. Consider measuring rendered content in your custom renderer."
    );
  }
  if (freeSolo) {
    if (searchable === false) {
      logger.error(
        "`freeSolo` requires `searchable` to be `true` (default). It is not supported in non-searchable (Select) mode."
      );
    }
    if (!createOptionLabel) {
      logger.error("Please provide `createOptionLabel` if `freeSolo=true`.");
    }
    if (singleLine) {
      logger.error(
        "`freeSolo` is not supported with `singleLine`. The comma-separated display conflicts with free text input."
      );
    }
  }
};

export default printErrors;
