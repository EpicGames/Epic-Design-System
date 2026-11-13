"use client";

import React, { type ComponentProps } from "react";
import { cx } from "classix";
import {
  MenuItem as BaseMenuItem,
  type MenuItemProps as BaseMenuItemProps,
  SubmenuTrigger as BaseSubmenuTrigger,
  Menu as BaseMenu,
} from "react-aria-components";
import { isIcon } from "../internal/isIcon";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import { overrideProps } from "../internal/overrideProps";
import { type Props } from "../internal/htmlProps";
import { Text, type TextProps } from "../Text";
import { type CounterProps } from "../Counter";
import { themeVars } from "../theme/themeVars.css";
import { Internal_Popover } from "../internal/Popover";
import { menuZIndex } from "../internal/consts";
import { ChevronRightIcon } from "../icons/ChevronRightIcon";
import { CheckIcon } from "../icons/CheckIcon";
import {
  UiHeavyCheckIconLG,
  UiHeavyCheckIconMD,
  UiHeavyCheckIconSM,
} from "../internal/HeavyCheckIcon";
import { useMenuSize } from "./MenuSizeContext";
import { type MenuSectionProps } from "./MenuSection";
import type { SizeVariant } from "./Menu.css";
import * as styles from "./Menu.css";

type Key = string | number;

// The multi-select checkbox glyph scales with the menu size so it stays
// proportional to the checkbox box (which is sized per `size`).
const renderCheckboxGlyph = (size: SizeVariant) => {
  switch (size) {
    case "lg":
      return <UiHeavyCheckIconLG />;
    case "sm":
      return <UiHeavyCheckIconSM />;
    default:
      return <UiHeavyCheckIconMD />;
  }
};

export type MenuItemProps = Omit<
  Props<
    "div",
    Pick<BaseMenuItemProps, "onAction" | "href"> & {
      className?: ComponentProps<"div">["className"];
      /** Label text. */
      children: React.ReactNode;
      /** Display an icon or component at the beginning of label text. */
      icon?: React.ReactElement;
      /** Whether the item is disabled. */
      disabled?: boolean;
      /** Text color. */
      color?: TextProps["color"];
      /** `MenuItem` ID which is given as a param for `Menu`'s `onAction` handler. */
      id?: Key;
      counter?: React.ReactElement<CounterProps>;
      /** Display an icon or component at the end of the menu item. Cannot be used with submenu prop. */
      endAdornment?: React.ReactElement;
      /**
       * Submenu section. When provided, a ChevronRightIcon is automatically added and a submenu opens on hover.
       *
       * **Important:** Must be a `MenuSection` component. Cannot be used with endAdornment prop.
       */
      submenu?: React.ReactElement<MenuSectionProps>;
      /**
       * The delay time in milliseconds for the submenu to appear after hovering over the trigger.
       * @default 200
       */
      submenuDelay?: number;
      /** Optional description text displayed below the label. */
      description?: string;
    }
  >,
  "onClick"
>;

export const MenuItem = React.forwardRef<HTMLDivElement, MenuItemProps>(
  function MenuItem(
    {
      icon,
      children,
      className,
      disabled,
      color,
      counter,
      endAdornment,
      submenu,
      submenuDelay,
      description,
      href,
      ...rootProps
    }: MenuItemProps,
    ref: MenuItemProps["ref"]
  ) {
    const size = useMenuSize();

    const menuItem = (
      // @ts-expect-error React 19 event handler type incompatibility
      <BaseMenuItem
        className={cx(styles.menuItem({ disabled }), className)}
        {...getDisabledClickHandlers(disabled)}
        {...rootProps}
        {...(href ? { href } : {})}
        isDisabled={disabled}
        ref={ref}
      >
        {({ isSelected, selectionMode }) => {
          // `selectionMode` comes from react-aria and reflects the *enclosing*
          // menu/collection, so submenus (whose BaseMenu has no selectionMode)
          // correctly report "none" and render no checkbox.
          const isMultiSelect = selectionMode === "multiple";
          // The trailing check icon is the single-select affordance only.
          const showSingleSelectCheck = isSelected && !isMultiSelect;
          return (
            <div className={styles.menuItemContent}>
              {isMultiSelect && (
                <span
                  aria-hidden
                  className={styles.menuItemCheckbox({
                    size,
                    checked: isSelected,
                    disabled: Boolean(disabled),
                  })}
                >
                  {isSelected && renderCheckboxGlyph(size)}
                </span>
              )}
              {icon &&
                (isIcon(icon)
                  ? overrideProps(icon, {
                      _sizeVar: themeVars.selection.adornmentNext,
                    })
                  : icon)}
              <div className={styles.label}>
                <Text variant="uiMD" color={color}>
                  {children}
                </Text>
                {description && (
                  <Text variant="uiSM" color="secondary" as="div">
                    {description}
                  </Text>
                )}
              </div>
              {counter}
              {submenu && (
                <ChevronRightIcon
                  _sizeVar={themeVars.selection.adornmentNext}
                  color="secondary"
                />
              )}
              {showSingleSelectCheck && (
                <CheckIcon
                  _sizeVar={themeVars.size.dimension[16]}
                  color="select"
                />
              )}
              {endAdornment &&
                !submenu &&
                !showSingleSelectCheck &&
                (isIcon(endAdornment)
                  ? overrideProps(endAdornment, {
                      _sizeVar: themeVars.selection.adornmentNext,
                      color: "secondary",
                    })
                  : endAdornment)}
            </div>
          );
        }}
      </BaseMenuItem>
    );

    // If submenu is provided, wrap with SubmenuTrigger
    if (submenu) {
      return (
        <BaseSubmenuTrigger delay={submenuDelay}>
          {menuItem}
          <Internal_Popover
            className={cx(
              styles.submenuPopover,
              styles.menuClip({ size, fieldBased: false })
            )}
            style={{ zIndex: menuZIndex }}
          >
            <BaseMenu className={cx(styles.menu({ size, fieldBased: false }))}>
              {submenu}
            </BaseMenu>
          </Internal_Popover>
        </BaseSubmenuTrigger>
      );
    }

    return menuItem;
  }
);
