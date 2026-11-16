/* eslint-disable react/no-multi-comp */

"use client";

import React, { useContext } from "react";
import { cx } from "classix";
import type { Props } from "../../../internal/htmlProps";
import * as menuStyles from "../../../Menu/Menu.css";
import { getDisabledClickHandlers } from "../../../internal/disabledClickHandlers";
import { UiCheckIconMD } from "../../../internal/CheckIcon";
import { Text, type TextProps } from "../../../Text";
import { type CheckboxProps } from "../../../Checkbox";
import { UiHeavyCheckIconMD } from "../../../internal/HeavyCheckIcon";
import * as styles from "../1-ComboBox.css";
import * as checkBoxStyles from "../../../Checkbox/Checkbox.css";
import { UiHeavyDashIconMD } from "../../../internal/HeavyDashIcon";
import { type Option } from "../ComboBox.types";
import { escapeRegExp } from "../../../internal/escapeRegExp";
import { PlusIcon } from "../../../icons/PlusIcon";
import { themeVars } from "../../../theme";
import { ListItemContext } from "./ListItemContext";

export type ComboBoxItemProps = Props<
  "div",
  {
    createOptionLabel?: string;
    disabled?: boolean;
    freeSoloAdd?: boolean;
    indeterminate?: boolean;
    index: number;
    label: string;
    selected: boolean;
    value: number | string;
  }
>;

const ComboBoxItem = React.forwardRef<HTMLDivElement, ComboBoxItemProps>(
  function ComboBoxItem(
    {
      className,
      createOptionLabel,
      disabled,
      freeSoloAdd,
      indeterminate,
      index,
      label,
      selected,
      value,
      ...rootProps
    },
    ref
  ) {
    const {
      activeIndex,
      hasSelection: padding,
      inputValue,
      multiple: checkbox,
      searchHighlight,
      renderListItem = ({ label }: Option<string | number>) => {
        return (
          <ComboBoxItemLabel {...{ searchHighlight, inputValue }}>
            {label}
          </ComboBoxItemLabel>
        );
      },
      virtualized,
    } = useContext(ListItemContext);
    const focused = index === activeIndex || undefined;

    if (freeSoloAdd) {
      return (
        <div
          {...rootProps}
          className={cx(
            menuStyles.menuItem(),
            virtualized && styles.virtualizedListItem,
            className
          )}
          ref={ref}
          role="option"
          data-focus={focused}
          aria-selected={false}
        >
          <div className={menuStyles.menuItemContent}>
            <PlusIcon
              _sizeVar={themeVars.selection.adornmentNext}
              aria-hidden
            />
            <Text variant="uiMD" className={styles.itemLabel}>
              {createOptionLabel} &quot;{label}&quot;
            </Text>
          </div>
        </div>
      );
    }

    return (
      <div
        {...rootProps}
        className={cx(
          menuStyles.menuItem({
            disabled,
          }),
          className,
          virtualized && styles.virtualizedListItem
        )}
        ref={ref}
        role="option"
        data-focus={focused}
        data-index={virtualized ? index : undefined}
        data-disabled={disabled || undefined}
        aria-disabled={disabled || undefined}
        aria-selected={selected}
        {...getDisabledClickHandlers(disabled)}
      >
        <div className={menuStyles.menuItemContent}>
          {checkbox ? (
            <ComboBoxCheckbox
              checked={indeterminate ? "indeterminate" : selected}
              disabled={disabled}
              aria-hidden
              size="sm"
            />
          ) : selected ? (
            <div className={menuStyles.selectedIcon}>
              <UiCheckIconMD />
            </div>
          ) : padding ? (
            <div className={menuStyles.selectedPlaceholder} />
          ) : null}
          <span className={styles.renderListItemSlot}>
            {renderListItem({ value, label, disabled })}
          </span>
        </div>
      </div>
    );
  }
);

export const ComboBoxItemLabel: React.FC<
  Omit<TextProps, "children" | "variant"> & {
    searchHighlight?: boolean;
    inputValue?: string;
    children: string;
  }
> = ({
  children: labelProp,
  searchHighlight,
  inputValue = "",
  ...rootProps
}) => {
  const label = React.useMemo(() => {
    if (searchHighlight && inputValue) {
      const regexp = new RegExp(escapeRegExp(inputValue), "gi");
      const matches = labelProp.match(regexp) || [];
      const strParts = labelProp.split(regexp);
      const highlightedLabel: React.ReactNode[] = [];
      const len = strParts.length;
      for (let i = 0; i < len - 1; i++) {
        highlightedLabel[i + i * 2] = strParts[i];
        highlightedLabel[i + i * 2 + 1] = <mark key={i}>{matches[i]}</mark>;
      }
      highlightedLabel.push(strParts[len - 1]);
      return highlightedLabel;
    }
    return labelProp;
  }, [inputValue, labelProp, searchHighlight]);

  return (
    <Text
      {...rootProps}
      variant="uiMD"
      className={cx(styles.itemLabel, rootProps.className)}
    >
      {label}
    </Text>
  );
};

/** A non-interactive checkbox */
const ComboBoxCheckbox: React.FC<CheckboxProps> = ({ disabled, checked }) => (
  <div className={checkBoxStyles.checkboxContainer({ size: "sm" })}>
    <div
      tabIndex={-1}
      aria-hidden
      className={cx(styles.checkbox, checkBoxStyles.checkbox({ size: "sm" }))}
      data-disabled={disabled}
      data-state={
        checked === "indeterminate"
          ? "indeterminate"
          : checked === true
            ? "checked"
            : "unchecked"
      }
    >
      <div className={styles.iconWrapper}>
        {checked === true && (
          <UiHeavyCheckIconMD className={checkBoxStyles.icon} />
        )}
        {checked === "indeterminate" && <UiHeavyDashIconMD />}
      </div>
    </div>
  </div>
);

export default ComboBoxItem;
