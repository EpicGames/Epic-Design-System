"use client";

import React, { useId } from "react";
import { cx } from "classix";
import { type Props } from "../../internal/htmlProps";
import { useControlled } from "../../internal/useControlled";
import { Stack, type StackProps } from "../../Stack";
import { baseAccordionConstruction } from "./baseAccordionConstruction";

/**
 * Common props shared by all Accordion variants.
 */
export type AccordionCommonProps = {
  /**
   * Accordion size.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Accordion variant.
   * @default "solid"
   */
  variant?: "solid" | "ghost";
  /**
   * Disable the accordion.
   */
  disabled?: boolean;
  /**
   * Header title.
   */
  headerTitle: React.ReactNode;
  /**
   * Heading level for header.
   * @default "h3"
   */
  headerAs?: React.ElementType;
  /**
   * Expanded status in controlled mode.
   */
  expanded?: boolean;
  /**
   * Default expanded status in uncontrolled mode.
   */
  defaultExpanded?: boolean;
  /**
   * Change event handler for expanded status (for controlled use).
   */
  onChange?: (
    expanded?: boolean,
    event?: React.MouseEvent<HTMLButtonElement>
  ) => void;
  /**
   * Custom props for the content container.
   */
  contentContainerProps?: StackProps;
};

export type BaseAccordionProps = Props<
  "div",
  Omit<AccordionCommonProps, "headerTitle" | "headerAs"> & {
    /**
     * Component name for useControlled hook.
     */
    componentName?: string;
    /**
     * Render function for the header.
     */
    renderHeader: (props: {
      expanded: boolean;
      buttonId: string;
      sectionId: string;
      onChange: (
        expanded: boolean,
        event?: React.MouseEvent<HTMLButtonElement>
      ) => void;
      disabled?: boolean;
    }) => React.ReactNode;
  }
>;

export const Accordion = React.forwardRef<HTMLDivElement, BaseAccordionProps>(
  function Accordion(
    {
      children,
      className,
      componentName = "Accordion",
      contentContainerProps,
      defaultExpanded,
      disabled,
      expanded: expandedProp,
      onChange: onChangeProp,
      renderHeader,
      size,
      variant,
      ...rootProps
    }: BaseAccordionProps,
    ref
  ) {
    const [expanded, onChange] = useControlled({
      value: expandedProp,
      defaultValue: defaultExpanded,
      onChange: onChangeProp,
      componentName,
      stateVariableName: "expanded",
    });
    const buttonId = useId();
    const sectionId = useId();

    const isExpanded = expanded ?? false;

    return (
      <Stack
        gap={0}
        {...rootProps}
        className={cx(
          className,
          baseAccordionConstruction.root({
            size,
            variant,
            disabled: !!disabled,
          })
        )}
        data-expanded={isExpanded}
        ref={ref}
      >
        {renderHeader({
          expanded: isExpanded,
          buttonId,
          sectionId,
          onChange,
          disabled,
        })}
        <div
          className={cx(
            baseAccordionConstruction.contentWrapper,
            isExpanded && baseAccordionConstruction.contentWrapperExpanded
          )}
        >
          <div
            className={baseAccordionConstruction.contentInner}
            inert={!isExpanded || undefined}
          >
            <Stack
              aria-labelledby={buttonId}
              aria-hidden={!isExpanded}
              className={cx(
                contentContainerProps?.className,
                baseAccordionConstruction.content,
                baseAccordionConstruction.contentSlot,
                isExpanded && baseAccordionConstruction.contentSlotExpanded
              )}
              gap={16}
              id={sectionId}
              role="region"
              {...contentContainerProps}
            >
              {children}
            </Stack>
          </div>
        </div>
      </Stack>
    );
  }
);
