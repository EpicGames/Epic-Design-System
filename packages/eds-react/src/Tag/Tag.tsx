"use client";

import React from "react";
import { cx } from "classix";
import type { PolymorphicProps } from "../internal/htmlProps";
import { UiChevronRightIcon } from "../internal/ChevronRightIcon";
import { isInteractiveComponent } from "../internal/isInteractiveComponent";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Tag");
import { overrideProps } from "../internal/overrideProps";
import { type IconProps } from "../Icon";
import { themeVars } from "../theme/themeVars.css";
import * as styles from "./Tag.css";
import type { Variants } from "./Tag.css";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

export type TagProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<
    C,
    {
      /** The icon to display in the tag. */
      icon?: React.ReactNode;
      /** The label to display in the tag. */
      label?: React.ReactNode;
      /**
       * The link hint to display in the tag.
       * Displayed only if `interactive` is `true`.
       */
      showLinkHint?: boolean;
      /**
       * Interactive tag.
       */
      interactive?: boolean;
      /**
       * Size.
       * @default "md"
       */
      size?: Variants["size"];
      /**
       * Color.
       * @default "neutral"
       */
      color?: Variants["color"];
      /**
       * Emphasis.
       * @default "low"
       */
      emphasis?: Variants["emphasis"];
    },
    "children"
  >;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Tag: <C extends React.ElementType = DefaultElement>(
  props: TagProps<C>
) => React.ReactElement | null = React.forwardRef(function Tag<
  C extends React.ElementType = DefaultElement,
>(
  {
    emphasis = "low",
    size = "md",
    color = "neutral",
    icon,
    className,
    as,
    label,
    showLinkHint,
    interactive = isInteractiveComponent(as),
    ...props
  }: TagProps<C>,
  ref: typeof props.ref
) {
  if (!interactive && showLinkHint) {
    logger.warn(
      "`showLinkHint` doesn't have any effect when tag is not interactive."
    );
  }

  const Component = as ?? defaultElement;

  return (
    <Component
      {...props}
      className={cx(
        styles.root({ emphasis, size, color, interactive }),
        className
      )}
      ref={ref}
    >
      {icon &&
        overrideProps<IconProps>(icon, {
          _sizeVar: {
            lg: themeVars.status.icon.primary["2xl"],
            md: themeVars.status.icon.primary.lg,
            sm: themeVars.status.icon.primary.md,
          }[size],
        })}
      {label && <span className={styles.label}>{label}</span>}
      {interactive && showLinkHint && (
        <UiChevronRightIcon className={styles.linkHint} />
      )}
    </Component>
  );
});
