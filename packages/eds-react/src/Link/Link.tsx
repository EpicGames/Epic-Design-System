"use client";

import React from "react";
import { cx } from "classix";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Link");
import {
  Link as BaseLink,
  type LinkProps as BaseLinkProps,
} from "../base/Link";
import { VisuallyHidden } from "../base/VisuallyHidden";
import { useLocalization } from "../internal/useLocalization";
import { overrideProps } from "../internal/overrideProps";
import { linkForPagination } from "../internal/specialCases.css";
import { type IconProps } from "../Icon";
import { themeVars } from "../theme/themeVars.css";
import { linkClasses } from "./Link.css";
import type { Variants } from "./Link.css";

const _defaultElement = "a";
type DefaultElement = typeof _defaultElement;

type LinkOwnProps = {
  /** Icon. */
  icon?: React.ReactNode;
  /**
   * Open the link in a new tab. Use when linking to a different website, a document, etc.
   * External links should also specify `externalLabel` to indicate to the user that they open in a new tab.
   */
  external?: boolean;
  /**
   * Accessibility label for external links. Should be something like "opens in a new tab".
   * Will also be visually shown after the label text if the link doesn't have an icon (to indicate that it opens in a new tab).
   */
  externalLabel?: string;
  /**
   * Size.
   * @default "md"
   */
  size?: Variants["size"];
  /**
   * Control visited link color styling.
   * - `true`: Force show visited state (purple color)
   * - `false`: Force hide visited state
   * - `undefined`: Use default behavior (show for inline links, hide for standalone)
   * @default undefined
   */
  visitedLinkColor?: boolean;
  /**
   * Variant.
   * @default "primary"
   */
  variant?: Variants["variant"];
};

export type LinkProps<C extends React.ElementType = DefaultElement> =
  BaseLinkProps<C> & LinkOwnProps;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Link: <C extends React.ElementType = DefaultElement>(
  props: LinkProps<C>
) => React.ReactElement | null = React.forwardRef(function Link<
  C extends React.ElementType = DefaultElement,
>(props: LinkProps<C>, ref: typeof props.ref) {
  const {
    size = "md",
    variant = "primary",
    href,
    className,
    children,
    external,
    externalLabel: _externalLabel, // Don't want it in rootProps.
    icon,
    visitedLinkColor,
    ...rootProps
  } = props;

  const { externalLabel } = useLocalization("Link", props);

  if (props.target === "_blank")
    logger.error('Use the `external` prop instead of target="_blank".');

  if (external && !externalLabel)
    logger.error(
      'Provide an accessible `externalLabel` when `external` is true. For example "opens in a new tab".'
    );

  // Check if component is being used polymorphically (e.g., as={Link} in Button)
  // @ts-expect-error - data-polymorphic-component is not in the type definition but is valid
  const isPolymorphic = rootProps["data-polymorphic-component"] === true;

  return (
    <BaseLink
      {...(rootProps as BaseLinkProps<C>)}
      external={external}
      href={href}
      className={cx(
        !isPolymorphic &&
          linkClasses({
            size,
            variant,
            visitedLinkColor,
          }),
        linkForPagination,
        className
      )}
      ref={ref}
    >
      {children}
      {icon &&
        overrideProps<IconProps>(icon, {
          _sizeVar: themeVars.navigation.icon.md,
        })}
      {external && !icon && icon !== null && <span aria-hidden="true">↗</span>}
      {external &&
        externalLabel &&
        (icon === null ? (
          <> ({externalLabel})</>
        ) : (
          <VisuallyHidden> ({externalLabel})</VisuallyHidden>
        ))}
    </BaseLink>
  );
});
