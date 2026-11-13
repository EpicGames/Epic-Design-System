"use client";

import React from "react";
import { cx } from "classix";
import * as BaseTabs from "@radix-ui/react-tabs";
import flattenChildren from "react-keyed-flatten-children";
import ChevronLeftIcon from "@epicgames/eds-react/icons/ChevronLeftIcon";
import ChevronRightIcon from "@epicgames/eds-react/icons/ChevronRightIcon";
import { mergeRefs } from "../internal/mergeRefs";
import { type Direction, useDirection } from "../internal/useDirection";
import { Stack, type StackProps } from "../Stack";
import type { Props } from "../internal/htmlProps";
import { useControlled } from "../internal/useControlled";
import { IconButton } from "../IconButton";
import { useAnimateSelected } from "../internal/useAnimateSelected";
import { type TabProps } from "../Tab";
import type { Variants } from "../Tab/tabConstruction";
import { tabsOwnClasses } from "./tabsConstruction";
import { useTabsScroll } from "./useTabsScroll";

type Value = string | number;

type TabsOwnProps = {
  /**
   * `Tab` components.
   */
  children: React.ReactNode[];
  /**
   * The value (index number by default) of the tab to be selected by default in uncontrolled mode.
   */
  defaultValue?: Value;
  /**
   * Horizontal alignment of the tab list.
   * @default "start"
   */
  align?: "start" | "center" | "end";
  /**
   * The value for the selected tab, if controlled.
   */
  value?: Value;
  /**
   * The gap between the tab list and the tab content. Must be a valid EDS `size.dimension` token.
   */
  gap?: StackProps["gap"];
  /**
   * A full width divider between tabs and content.
   */
  divider?: boolean;
  /**
   * Change event handler when a `Tab` is clicked.
   */
  onChange?: (
    value: Value,
    event?: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
  /**
   * Size
   * @default "md"
   */
  size?: Variants["size"];
  /**
   * Disable overflow and scroll control buttons. Used when scrolling is undesirable or is handled locally.
   * @default false
   */
  disableScroll?: boolean;
};

export type TabsProps = Props<"div", TabsOwnProps>;

const tabRowGap: Record<
  NonNullable<TabsProps["size"]>,
  StackProps["rowGap"]
> = {
  lg: 20,
  md: 16,
  sm: 12,
};

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  {
    align = "start",
    children,
    className,
    divider = false,
    defaultValue: defaultValueProp,
    gap,
    onChange: onChangeProp,
    size = "md",
    value: valueProp,
    disableScroll = false,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...rootProps
  },
  ref
) {
  const defaultValue = React.useMemo(() => {
    if (defaultValueProp !== undefined) return defaultValueProp;
    if (valueProp !== undefined) return undefined;
    const firstChild = flattenChildren(children)[0];
    if (React.isValidElement<TabProps>(firstChild))
      return firstChild.props.value || 0;
    return 0;
  }, [children, defaultValueProp, valueProp]);

  const [value, onChange] = useControlled({
    value: valueProp,
    defaultValue,
    onChange: onChangeProp,
    componentName: "Tabs",
    stateVariableName: "value",
  });

  const calculateStyles = React.useCallback(
    (
      container: HTMLDivElement,
      activeElement: HTMLDivElement,
      direction: Direction
    ) => {
      const translateValue =
        direction === "rtl"
          ? -(
              container.offsetWidth -
              activeElement.offsetLeft -
              activeElement.offsetWidth
            )
          : activeElement.offsetLeft;

      return {
        transform: `translateX(${translateValue}px)`,
        width: `${activeElement.clientWidth}px`,
      };
    },
    []
  );

  const dir = useDirection();
  const {
    containerRef,
    activeElementRef,
    elementStyle,
    isAnimating,
    animatedElementRef,
  } = useAnimateSelected<HTMLDivElement, HTMLDivElement>({
    calculateStyles,
    dir,
  });

  const listRef = React.useRef<HTMLDivElement>(null);
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  // Use custom hook for scroll state management
  const { isOverflown, canScrollStart, canScrollEnd, handleScroll } =
    useTabsScroll({ listRef, dir });

  let hasContent = false;
  const tabs = React.Children.map(children, (child, tabIndex) => {
    if (React.isValidElement<TabProps>(child)) {
      if (child.props.content) hasContent = true;
      const childValue =
        child.props.value !== undefined ? child.props.value : tabIndex;
      const selected = value === childValue;
      return {
        ...child.props,
        value: String(childValue),
        component: React.cloneElement(child, {
          key: tabIndex,
          content: undefined, // The "content" prop is not needed for the actual component we render later
          _size: size,
          _selected: selected,
          // @ts-ignore
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-assignment
          ref: selected ? mergeRefs(activeElementRef, child.ref) : child.ref,
          ...(hasContent ? {} : { "aria-selected": selected }),
          onClick: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
            if (child.props.onClick) child.props.onClick(e);
            onChange(childValue, e);
          },
        }),
      };
    } else {
      return null;
    }
  })!;

  const indicator = (
    <div
      className={tabsOwnClasses.indicator}
      style={elementStyle}
      ref={animatedElementRef}
    />
  );

  const dividerElement = divider && <div className={tabsOwnClasses.divider} />;

  // Scroll button component
  // eslint-disable-next-line react/no-multi-comp, react/display-name
  const ScrollButton = React.memo(
    ({
      direction,
      visible,
    }: {
      direction: "start" | "end";
      visible: boolean;
    }) => {
      if (!visible) return null;

      const isStart = direction === "start";
      const icon =
        (isStart && dir === "ltr") || (!isStart && dir === "rtl") ? (
          <ChevronLeftIcon size={20} />
        ) : (
          <ChevronRightIcon size={20} />
        );

      // In RTL, "start" is physically on the right, "end" is physically on the left
      const side =
        (isStart && dir === "ltr") || (!isStart && dir === "rtl")
          ? "left"
          : "right";

      return (
        <div className={tabsOwnClasses.scrollButtonContainer({ dir, side })}>
          <IconButton
            className={tabsOwnClasses.scrollButton}
            size="sm"
            round
            icon={icon}
            aria-hidden
            tabIndex={-1}
            onClick={() => handleScroll(direction)}
          />
        </div>
      );
    }
  );

  const tabListWrapper = ({
    tabList,
    ...rootProps
  }: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    tabList: React.ReactElement<any>;
  } & StackProps) => (
    <Stack
      {...rootProps}
      // @ts-ignore - mergeRefs type issue
      ref={rootProps.ref ? mergeRefs(wrapperRef, rootProps.ref) : wrapperRef}
      className={cx(tabsOwnClasses.wrapper, rootProps.className)}
    >
      {!disableScroll && (
        <>
          <ScrollButton
            direction="start"
            visible={isOverflown && canScrollStart}
          />
          <ScrollButton direction="end" visible={isOverflown && canScrollEnd} />
        </>
      )}
      {tabList}
      {dividerElement}
    </Stack>
  );

  if (hasContent) {
    return (
      <BaseTabs.Root
        value={String(value)}
        // @ts-ignore - HTML `dir` attribute is typed as `string` instead of `"ltr" | "rtl" | "auto"`.
        dir={dir} // For some reason Radix doesn't inherit correct `dir` from DirectionProvider, so we pass it explicitly here.
        {...rootProps}
        className={cx(tabsOwnClasses.root, className)}
        ref={ref}
        asChild
      >
        <Stack gap={gap}>
          {tabListWrapper({
            tabList: (
              <BaseTabs.List
                asChild
                className={cx(
                  tabsOwnClasses.tabList({
                    align: isOverflown ? "start" : align,
                    disableScroll,
                  }),
                  tabsOwnClasses.animated({ animating: isAnimating })
                )}
                ref={mergeRefs(containerRef, listRef)}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
              >
                <Stack
                  rowGap={tabRowGap[size]}
                  direction="row"
                  noWrap
                  className={tabsOwnClasses.columnGap({ size })}
                >
                  {tabs.map(({ component, disabled, value }) => (
                    <BaseTabs.Trigger
                      value={value}
                      disabled={disabled}
                      key={value}
                      asChild
                    >
                      {component}
                    </BaseTabs.Trigger>
                  ))}
                  {indicator}
                </Stack>
              </BaseTabs.List>
            ),
          })}
          {tabs.map(tab => (
            <BaseTabs.Content
              className={tabsOwnClasses.content}
              value={tab.value}
              key={tab.value}
            >
              {tab.content}
            </BaseTabs.Content>
          ))}
        </Stack>
      </BaseTabs.Root>
    );
  }

  return tabListWrapper({
    ref,
    ...rootProps,
    tabList: (
      <Stack
        className={cx(
          tabsOwnClasses.root,
          tabsOwnClasses.tabList({
            align: isOverflown ? "start" : align,
            disableScroll,
          }),
          tabsOwnClasses.animated({ animating: isAnimating }),
          tabsOwnClasses.columnGap({ size })
        )}
        role="tablist"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        rowGap={tabRowGap[size]}
        noWrap
        direction="row"
        ref={mergeRefs(containerRef, listRef)}
      >
        {tabs.map(({ component }) => component)}
        {indicator}
      </Stack>
    ),
  });
});
