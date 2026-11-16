"use client";

import { cx } from "classix";
import React from "react";
import type { IconProps } from "@epicgames/eds-react/Icon";
import type { PolymorphicProps } from "../internal/htmlProps";
import { useControlled } from "../internal/useControlled";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import { useLocalization } from "../internal/useLocalization";
import { DevConsole } from "../internal/devConsole";
import { UiChevronRightIcon } from "../internal/ChevronRightIcon";
import { useSideNavContext } from "./useSideNavContext";
import { useSideNavItem } from "./useSideNavItem";
import {
  useSideNavTreeDepth,
  useSideNavTreeParentRef,
  SideNavTreeDepthProvider,
} from "./useSideNavTreeContext";
import { SideNavMenu } from "./primitives";
import { SideNavItemContent } from "./SideNavItemContent";
import { itemLabel, itemEndAdornmentWrapper } from "./primitives.css";
import * as styles from "./SideNavTreeItem.css";

const logger = new DevConsole("SideNavTreeItem");
const treeItemDefaultElement = "li";
type TreeItemDefaultElement = typeof treeItemDefaultElement;

export type SideNavTreeItemProps<
  C extends React.ElementType = TreeItemDefaultElement,
> = PolymorphicProps<
  C,
  {
    /** The label for the tree item trigger */
    label: React.ReactNode;
    /** Optional leading icon (rendered after the chevron) */
    icon?: React.ReactElement<IconProps>;
    /** Optional trailing content (badge, counter, etc.) */
    endAdornment?: React.ReactNode;
    /**
     * Whether the item is currently active/selected
     * @default false
     */
    selected?: boolean;
    /**
     * Whether the item is disabled
     * @default false
     */
    disabled?: boolean;
    /** Controlled expanded state */
    expanded?: boolean;
    /** Default expanded state for uncontrolled mode */
    defaultExpanded?: boolean;
    /** Callback when expanded state changes */
    onExpandedChange?: (expanded: boolean) => void;
    /** Accessible label for the submenu container. Defaults to `"${label} submenu"`. */
    submenuLabel?: string;
    /** Nested navigation items revealed when expanded */
    children?: React.ReactNode;
  }
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const SideNavTreeItem: <
  C extends React.ElementType = TreeItemDefaultElement,
>(
  props: SideNavTreeItemProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function SideNavTreeItem<
  C extends React.ElementType = TreeItemDefaultElement,
>(
  {
    as,
    className,
    label,
    icon,
    endAdornment,
    selected = false,
    disabled = false,
    expanded: expandedProp,
    defaultExpanded,
    onExpandedChange,
    submenuLabel: submenuLabelProp,
    children,
    ...rootProps
  }: SideNavTreeItemProps<C>,
  ref: typeof rootProps.ref
) {
  const Element = as || treeItemDefaultElement;
  const depth = useSideNavTreeDepth();
  const { size } = useSideNavContext();
  const { submenuLabel: submenuLabelLocalized } = useLocalization(
    "SideNavTreeItem",
    { submenuLabel: submenuLabelProp }
  );

  if (
    typeof label !== "string" &&
    !submenuLabelProp &&
    !submenuLabelLocalized
  ) {
    logger.warn(
      "When `label` is not a string, please provide `submenuLabel` via props or `EDSProvider` to ensure the submenu has an accessible name."
    );
  }

  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const contentId = React.useId();

  const [expanded, setExpanded] = useControlled<boolean, boolean, undefined>({
    value: expandedProp,
    defaultValue: defaultExpanded,
    onChange: onExpandedChange,
    componentName: "SideNavTreeItem",
    stateVariableName: "expanded",
  });

  const isExpanded = expanded ?? false;
  const clampedDepth = Math.min(depth, 2) as 0 | 1 | 2;
  const hasChildren = children != null;
  const showChevron = hasChildren;

  const parentTriggerRef = useSideNavTreeParentRef();

  const {
    tabIndex,
    handleKeyDown,
    focusNext: focusNextItem,
    navId,
  } = useSideNavItem({
    itemRef: buttonRef,
    disabled,
  });

  const handleTreeKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        if (hasChildren && !isExpanded) {
          setExpanded(true);
        } else if (hasChildren && isExpanded) {
          focusNextItem({ name: navId });
        }
        break;
      case "ArrowLeft":
        event.preventDefault();
        if (hasChildren && isExpanded) {
          setExpanded(false);
        } else {
          parentTriggerRef?.current?.focus();
        }
        break;
    }
  };

  const handleCombinedKeyDown = (event: React.KeyboardEvent) => {
    handleTreeKeyDown(event);
    handleKeyDown(event);
  };

  const handleClick = () => {
    if (!disabled && hasChildren) {
      setExpanded(!isExpanded);
    }
  };

  const childDepth = Math.min(depth + 1, 3) as 1 | 2 | 3;

  return (
    <Element
      ref={ref}
      className={cx(styles.treeItemContainer, className)}
      {...rootProps}
    >
      <button
        ref={buttonRef}
        className={styles.treeItemTrigger({
          selected,
          depth: clampedDepth,
        })}
        type="button"
        aria-expanded={hasChildren ? isExpanded : undefined}
        aria-controls={hasChildren ? contentId : undefined}
        aria-current={selected && !hasChildren ? "page" : undefined}
        aria-disabled={disabled ? true : undefined}
        data-selected={selected || undefined}
        tabIndex={tabIndex}
        onClick={handleClick}
        onKeyDown={handleCombinedKeyDown}
        {...getDisabledClickHandlers(disabled)}
      >
        <span className={styles.chevronWrapper}>
          {showChevron && (
            <UiChevronRightIcon
              className={styles.chevronIcon[isExpanded ? "true" : "false"]}
              aria-hidden="true"
            />
          )}
        </span>
        <SideNavItemContent
          icon={icon}
          endAdornment={endAdornment}
          selected={selected}
          size={size}
          classes={{
            iconWrapper: styles.treeItemIconWrapper,
            label: itemLabel,
            endAdornmentWrapper: itemEndAdornmentWrapper,
          }}
        >
          {label}
        </SideNavItemContent>
      </button>
      {isExpanded && (
        <SideNavMenu
          id={contentId}
          className={styles.treeItemContent[childDepth]}
          aria-label={
            submenuLabelLocalized ||
            (typeof label === "string" ? `${label} submenu` : undefined)
          }
        >
          <SideNavTreeDepthProvider
            depth={depth + 1}
            parentTriggerRef={buttonRef}
          >
            {children}
          </SideNavTreeDepthProvider>
        </SideNavMenu>
      )}
    </Element>
  );
});
