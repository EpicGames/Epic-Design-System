"use client";

import React, { useId } from "react";
import { cx } from "classix";
import { type Props } from "../internal/htmlProps";
import { Text } from "../Text";
import ChevronDownIcon from "../icons/ChevronDownIcon";
import { Stack } from "../Stack";
import { IconButton } from "../IconButton";
import { overrideProps } from "../internal/overrideProps";
import { themeVars } from "../theme/themeVars.css";
import { type IconProps } from "../Icon";
import {
  Accordion as BaseAccordion,
  type AccordionCommonProps,
} from "../base/Accordion";
import * as baseStyles from "../base/Accordion/1-Accordion.css";
import * as styles from "./AccordionAdvanced.css";

export type AccordionAdvancedProps = Props<
  "div",
  AccordionCommonProps & {
    /** Accordion header icon. Use `Icon` component. */
    icon?: React.ReactNode;
    /**
     * Header description.
     */
    headerDescription?: React.ReactNode;
  }
>;

export const AccordionAdvanced = React.forwardRef<
  HTMLDivElement,
  AccordionAdvancedProps
>(function AccordionAdvanced(
  {
    children,
    className,
    contentContainerProps,
    defaultExpanded,
    disabled,
    expanded: expandedProp,
    headerAs = "h3",
    headerDescription,
    headerTitle,
    icon,
    onChange: onChangeProp,
    size = "md",
    variant = "solid",
    ...rootProps
  }: AccordionAdvancedProps,
  ref
) {
  const headerId = useId();
  const descriptionId = useId();

  return (
    <BaseAccordion
      {...rootProps}
      className={className}
      componentName="AccordionAdvanced"
      contentContainerProps={contentContainerProps}
      defaultExpanded={defaultExpanded}
      disabled={disabled}
      expanded={expandedProp}
      onChange={onChangeProp}
      ref={ref}
      size={size}
      variant={variant}
      renderHeader={({ expanded, buttonId, sectionId, onChange, disabled }) => (
        <Stack
          className={styles.header}
          direction="row"
          justify="space-between"
          align={headerDescription ? "start" : "center"}
          gap={8}
        >
          {icon &&
            overrideProps<IconProps>(icon, {
              className: cx(
                (icon as React.ReactElement<IconProps>).props.className,
                styles.headerIcon
              ),
              _sizeVar: {
                lg: themeVars.feedback.icon.md,
                md: themeVars.feedback.icon.md,
                sm: themeVars.feedback.icon.sm,
              }[size],
            })}
          <Stack className={styles.headerTextContainer} gap={0}>
            <Text
              id={headerId}
              variant={size === "sm" ? "paragraphMD" : "paragraphLG"}
              as={headerAs}
            >
              <b>{headerTitle}</b>
            </Text>
            {headerDescription && (
              <Text
                id={descriptionId}
                variant={size === "sm" ? "paragraphSM" : "paragraphMD"}
              >
                {headerDescription}
              </Text>
            )}
          </Stack>
          <IconButton
            id={buttonId}
            round
            disabled={disabled}
            aria-labelledby={headerId}
            aria-describedby={headerDescription ? descriptionId : undefined}
            variant="ghost"
            iconColor="secondary"
            onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
              onChange(!expanded, e)
            }
            aria-controls={sectionId}
            aria-expanded={expanded}
            className={cx(
              styles.headerButton,
              baseStyles.chevronIcon,
              expanded && baseStyles.chevronIconExpanded
            )}
            size={size === "sm" ? "sm" : "md"}
            icon={<ChevronDownIcon color="secondary" />}
          />
        </Stack>
      )}
    >
      {children}
    </BaseAccordion>
  );
});
