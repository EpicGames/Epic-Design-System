"use client";

import React, { type CSSProperties } from "react";
import { cx } from "classix";
import {
  Menu as BaseMenu,
  MenuTrigger,
  Separator as BaseMenuSeparator,
  type MenuProps as BaseMenuProps,
  type PopoverProps as MenuPopoverProps,
  Pressable,
} from "react-aria-components";
import { type PressEvents } from "react-aria";
import { menuZIndex } from "../internal/consts";
import { DevConsole } from "../internal/devConsole";
import { Internal_Popover } from "../internal/Popover";
import { type RestrictedChildren } from "../internal/restrictedChildren";
import { isMenuSection } from "../internal/isMenuSection";
import { getInvalidChildErrorMessage } from "../internal/getInvalidChildErrorMessage";
import type { SizeVariant } from "./Menu.css";
import { type MenuSectionProps } from "./MenuSection";
import { MenuSizeContext } from "./MenuSizeContext";
import * as styles from "./Menu.css";

const logger = new DevConsole("Menu");

type Key = string | number;
export type MenuProps = {
  /** The CSS className for the element. */
  className?: string;
  /** The inline style for the element. */
  style?: CSSProperties;
  /** Disable whole menu and prevent opening it with trigger component. */
  disabled?: boolean;
  /** Button that opens the menu */
  trigger: React.ComponentProps<typeof Pressable>["children"];
  /**
   * The placement of the `Menu` with respect to its trigger element.
   * @default "bottom"
   */
  placement?: MenuPopoverProps["placement"];
  /**
   * The menu sections. MenuDividers are automatically added between sections.
   *
   * **Important:** Only `MenuSection` components should be direct children of `Menu`.
   * Each `MenuSection` wraps `MenuItem` components. Passing `MenuItem` directly
   * to `Menu` will cause runtime errors.
   *
   * @example
   * ```tsx
   * <Menu trigger={<Button>Options</Button>}>
   *   <MenuSection>
   *     <MenuItem id="edit">Edit</MenuItem>
   *     <MenuItem id="delete">Delete</MenuItem>
   *   </MenuSection>
   * </Menu>
   * ```
   */
  children: RestrictedChildren<MenuSectionProps>;
  /** The ref for the element. */
  ref?: React.Ref<HTMLDivElement>;
  /** Handler for `MenuItem` selection. */
  onAction?: (id: Key) => void;
  /** Handler for trigger click event. */
  onPress?: PressEvents["onPress"];
  /** Handler that is called when the overlay's open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /**
   * Container element in which the overlay portal will be placed.
   * @default document.body
   */
  portalContainer?: Element;
  /**
   * Size.
   * @default "md"
   */
  size?: SizeVariant;
  /**
   * The type of selection that is allowed in the menu. Use `"multiple"` to
   * render a checkbox affordance per item and allow more than one item to be
   * selected at a time.
   * @default undefined (no selection)
   */
  selectionMode?: "single" | "multiple";
  /**
   * The currently selected keys in the menu (controlled). Works with both
   * selectionMode="single" and selectionMode="multiple".
   */
  selectedKeys?: "all" | Iterable<Key>;
  /**
   * The initial selected keys in the menu (uncontrolled). Works with both
   * selectionMode="single" and selectionMode="multiple".
   */
  defaultSelectedKeys?: "all" | Iterable<Key>;
  /**
   * Handler that is called when the selection changes. Works with both
   * selectionMode="single" and selectionMode="multiple"; in multiple mode the
   * set contains every currently selected key.
   */
  onSelectionChange?: (keys: "all" | Set<Key>) => void;
  /**
   * Whether the menu should not allow empty selection. Works with both
   * selectionMode="single" and selectionMode="multiple".
   */
  disallowEmptySelection?: boolean;
} & Pick<
  BaseMenuProps<React.ReactElement<MenuSectionProps>>,
  "aria-describedby" | "aria-details" | "aria-label" | "aria-labelledby" | "id"
>;

/**
 * A simple popup menu to display a set of additional actions.
 */
export const Menu = React.forwardRef(function Menu(
  {
    className,
    disabled,
    onOpenChange,
    onPress,
    placement,
    portalContainer,
    size = "md",
    selectionMode,
    trigger,
    children,
    onAction,
    ...rootProps
  }: MenuProps,
  ref: MenuProps["ref"]
) {
  // Runtime validation in development
  if (process.env.NODE_ENV !== "production") {
    React.Children.forEach(children, child => {
      if (!isMenuSection(child)) {
        logger.error(
          getInvalidChildErrorMessage(
            child,
            "MenuSection",
            "Menu",
            "Make sure to wrap MenuItem components in a MenuSection"
          )
        );
      }
    });
  }

  // Automatically insert dividers between MenuSection components
  const childrenArray = React.Children.toArray(children);
  const childrenWithDividers = childrenArray.flatMap((child, index) => {
    // If not the last section, add a divider after it
    if (index < childrenArray.length - 1) {
      return [
        child,
        <BaseMenuSeparator
          key={`divider-${index}`}
          className={styles.menuDivider}
        />,
      ];
    }
    return [child];
  });

  return (
    <MenuSizeContext.Provider value={size}>
      <MenuTrigger onOpenChange={onOpenChange}>
        <Pressable isDisabled={disabled} onPress={onPress}>
          {React.cloneElement(trigger, {
            // @ts-ignore
            disabled,
          })}
        </Pressable>
        <Internal_Popover
          className={cx(
            styles.popover,
            styles.menuClip({ size, fieldBased: false })
          )}
          placement={placement}
          style={{ zIndex: menuZIndex }}
          UNSTABLE_portalContainer={portalContainer}
        >
          <BaseMenu
            {...rootProps}
            // react-aria also passes the item value; keep the documented `(id) => void`.
            onAction={onAction && (id => onAction(id))}
            selectionMode={selectionMode}
            className={cx(styles.menu({ size, fieldBased: false }), className)}
            ref={ref}
          >
            {childrenWithDividers}
          </BaseMenu>
        </Internal_Popover>
      </MenuTrigger>
    </MenuSizeContext.Provider>
  );
});
