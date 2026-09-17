"use client";

import { cx } from "classix";
import React from "react";
// eslint-disable-next-line @typescript-eslint/no-restricted-imports
import { assignInlineVars } from "@vanilla-extract/dynamic";
import type { Props } from "../internal/htmlProps";
import { type DimensionTokens, themeVars } from "../theme/themeVars.css";
import { iconConstruction, type Color } from "./iconConstruction";

export type IconProps = Props<
  "svg",
  {
    /**
     * Size.
     * @default 24
     */
    size?: DimensionTokens;
    /** Color
     * @default "inherit"
     */
    color?: Color;
    /** @internal **/
    _sizeVar?: string;
  }
>;

export const Icon = React.forwardRef<SVGSVGElement, IconProps>(function Icon(
  {
    className,
    color,
    size = 24,
    style: styleProp,
    _sizeVar = themeVars.size.dimension[size],
    ...rootProps
  },
  ref
) {
  const style: React.CSSProperties = React.useMemo(
    () => ({
      ...assignInlineVars({
        [iconConstruction.vars.size]: _sizeVar,
      }),
      ...styleProp,
    }),
    [_sizeVar, styleProp]
  );
  return (
    <svg
      aria-hidden="true"
      className={cx(iconConstruction.root({ color }), className)}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      style={style}
      data-eds-icon
      {...rootProps}
      ref={ref}
    />
  );
});
