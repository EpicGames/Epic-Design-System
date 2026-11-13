"use client";

import React from "react";
import type { Props } from "../internal/htmlProps";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Breadcrumbs");
import { Stack } from "../Stack";
import { getValidChildren } from "../internal/getValidChildren";
import { overrideProps } from "../internal/overrideProps";
import { type IconProps } from "../Icon";
import { themeVars } from "../theme/themeVars.css";
import * as styles from "./Breadcrumbs.css";
import {
  type BreadcrumbsContextProps,
  BreadcrumbsProvider,
} from "./BreadcrumbsContext";
import { type BreadcrumbItemProps } from "./BreadcrumbItem";

type BreadcrumbsOwnProps = BreadcrumbsContextProps & {
  /** Breadcrumb icon. */
  icon?: React.ReactNode;
};

export type BreadcrumbsProps = Props<"nav", BreadcrumbsOwnProps>;

export const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
  function Breadcrumbs(
    {
      children,
      icon,
      size = "md",
      underlined = false,
      variant = "primary",
      ...rootProps
    },
    ref
  ) {
    const validChildren = getValidChildren<BreadcrumbItemProps>(children);

    if (!rootProps["aria-label"])
      logger.error(
        "A `nav` element is not labelled. Provide `aria-label` to meet accessibility requirements (https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/examples/breadcrumb)."
      );

    return (
      <BreadcrumbsProvider value={{ variant, size, underlined }}>
        <Stack
          align="center"
          direction="row"
          gap={6}
          {...rootProps}
          ref={ref}
          as="nav"
        >
          {icon &&
            overrideProps<IconProps>(icon, {
              _sizeVar: {
                lg: themeVars.navigation.icon.lg,
                md: themeVars.navigation.icon.md,
                sm: themeVars.navigation.icon.sm,
              }[size],
              className: styles.icon({ variant }),
            })}
          {validChildren.length ? (
            <Stack as="ol" className={styles.list}>
              {validChildren}
            </Stack>
          ) : null}
        </Stack>
      </BreadcrumbsProvider>
    );
  }
);
