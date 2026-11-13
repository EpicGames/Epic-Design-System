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
import { tagOwnClasses, tagIconSizes } from "./tagConstruction";
import type { TagOwnProps } from "./TagOwnProps";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

export type TagProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, TagOwnProps<React.ReactNode>, "children">;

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
        tagOwnClasses.root({ emphasis, size, color, interactive }),
        className
      )}
      ref={ref}
    >
      {icon &&
        overrideProps<IconProps>(icon, {
          _sizeVar: tagIconSizes[size],
        })}
      {label && <span className={tagOwnClasses.label}>{label}</span>}
      {interactive && showLinkHint && (
        <UiChevronRightIcon className={tagOwnClasses.linkHint} />
      )}
    </Component>
  );
});
