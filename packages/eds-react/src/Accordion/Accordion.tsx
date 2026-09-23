"use client";

import React from "react";
import { cx } from "classix";
import { type Props } from "../internal/htmlProps";
import { Text } from "../Text";
import ChevronDownIcon from "../icons/ChevronDownIcon";
import { Stack } from "../Stack";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import {
  Accordion as BaseAccordion,
  type AccordionCommonProps,
} from "../base/Accordion";
import { themeVars } from "../theme/themeVars.css";
import * as baseStyles from "../base/Accordion/1-Accordion.css";
import * as ownStyles from "./Accordion.css";

export type AccordionProps = Props<"div", AccordionCommonProps>;

// @ts-ignore Type annotation needed for better type inference but incompatible with forwardRef return type
export const Accordion: (props: AccordionProps) => React.ReactElement | null =
  React.forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
    {
      children,
      className,
      contentContainerProps,
      defaultExpanded,
      disabled,
      expanded: expandedProp,
      headerAs = "h3",
      headerTitle,
      onChange: onChangeProp,
      size = "md",
      variant = "solid",
      ...rootProps
    }: AccordionProps,
    ref
  ) {
    return (
      <BaseAccordion
        {...rootProps}
        className={className}
        componentName="Accordion"
        contentContainerProps={contentContainerProps}
        defaultExpanded={defaultExpanded}
        disabled={disabled}
        expanded={expandedProp}
        onChange={onChangeProp}
        ref={ref}
        size={size}
        variant={variant}
        renderHeader={({
          expanded,
          buttonId,
          sectionId,
          onChange,
          disabled,
        }) => (
          <Stack as={headerAs} className={ownStyles.header}>
            <Stack
              align="center"
              aria-controls={sectionId}
              aria-expanded={expanded}
              as="button"
              className={ownStyles.headerButton}
              direction="row"
              disabled={disabled}
              id={buttonId}
              justify="space-between"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                onChange(!expanded, e)
              }
              type="button"
              {...getDisabledClickHandlers<HTMLButtonElement>(disabled)}
            >
              <Text
                variant={size === "sm" ? "paragraphMD" : "paragraphLG"}
                as="span"
                className={ownStyles.headerText}
              >
                <b>{headerTitle}</b>
              </Text>
              <ChevronDownIcon
                color="secondary"
                _sizeVar={themeVars.feedback.icon.sm}
                className={cx(
                  baseStyles.chevronIcon,
                  expanded && baseStyles.chevronIconExpanded
                )}
              />
            </Stack>
          </Stack>
        )}
      >
        {children}
      </BaseAccordion>
    );
  });
