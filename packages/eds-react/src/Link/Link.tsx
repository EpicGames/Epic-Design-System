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
import { type IconProps } from "../Icon";
import { themeVars } from "../theme/themeVars.css";
import { linkOwnClasses } from "./linkConstruction";
import type { LinkOwnProps } from "./LinkOwnProps";

const _defaultElement = "a";
type DefaultElement = typeof _defaultElement;

export type LinkProps<C extends React.ElementType = DefaultElement> =
  BaseLinkProps<C> & LinkOwnProps<React.ReactNode>;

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
          linkOwnClasses.root({
            size,
            variant,
            visitedLinkColor,
          }),
        linkOwnClasses.paginationHook,
        className
      )}
      ref={ref}
    >
      {children}
      {icon &&
        overrideProps<IconProps>(icon, {
          _sizeVar: themeVars.navigation.icon.md,
          className: cx(
            React.isValidElement<{ className?: string }>(icon) &&
              icon.props.className,
            linkOwnClasses.icon
          ),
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
