"use client";

import React from "react";
import { Stack, type StackProps } from "../Stack";
import { type BaseAccordionProps } from "../base/Accordion/Accordion";
import { getValidChildren } from "../internal/getValidChildren";
import { isAccordion } from "../internal/isAccordion";
import { DevConsole } from "../internal/devConsole";
import { getInvalidChildErrorMessage } from "../internal/getInvalidChildErrorMessage";
import { type Props } from "../internal/htmlProps";

const logger = new DevConsole("AccordionGroup");

export type AccordionGroupProps = Props<
  "div",
  {
    /**
     * Accordion size.
     * @default "md"
     */
    size?: BaseAccordionProps["size"];
    /**
     * Accordion variant.
     * @default "solid"
     */
    variant?: BaseAccordionProps["variant"];
    /**
     * Disable all accordions.
     */
    disabled?: boolean;
    /**
     * Accordion components.
     *
     * **Important:** Only `Accordion` or `AccordionAdvanced` components should be direct children of `AccordionGroup`.
     * Passing other component types will cause runtime errors.
     *
     * @example
     * ```tsx
     * <AccordionGroup>
     *   <Accordion title="Section 1">Content 1</Accordion>
     *   <Accordion title="Section 2">Content 2</Accordion>
     * </AccordionGroup>
     * ```
     */
    children: React.ReactElement<BaseAccordionProps>[];
    /**
     * Gap between each accordion.
     * @default variant === "solid" ? 16 : 0
     */
    gap?: StackProps["gap"];
  }
>;

export const AccordionGroup = React.forwardRef<
  HTMLDivElement,
  AccordionGroupProps
>(function AccordionGroup(
  {
    children,
    disabled,
    size = "md",
    variant = "solid",
    gap = variant === "solid" ? 16 : 0,
    ...rootProps
  }: AccordionGroupProps,
  ref
) {
  // Runtime validation in development
  if (process.env.NODE_ENV !== "production") {
    React.Children.forEach(children, child => {
      if (!isAccordion(child)) {
        logger.error(
          getInvalidChildErrorMessage(child, "Accordion", "AccordionGroup")
        );
      }
    });
  }

  return (
    <Stack {...rootProps} gap={gap} ref={ref}>
      {getValidChildren<BaseAccordionProps>(children, true).map(child =>
        React.cloneElement(child, {
          size: size !== undefined ? size : child.props.size,
          variant: variant !== undefined ? variant : child.props.variant,
          disabled: disabled !== undefined ? disabled : child.props.disabled,
        })
      )}
    </Stack>
  );
});
