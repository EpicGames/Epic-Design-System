import { cx } from "classix";
import React from "react";
import type { Props } from "../internal/htmlProps";
import type { Variant } from "./Divider.css";
import { dividerClasses } from "./Divider.css";

export type DividerProps = Props<
  "div",
  {
    /**
     * Present as a vertical divider element. Supported in two contexts:
     * in inline flow, where it paints a rule at the height of the surrounding
     * text; and as a flex or grid item, where it takes the height of the row
     * it sits in and adds no height of its own to that row. Setting an
     * explicit height, or overriding `align-self`, through `className` or
     * `style` takes over the divider's height.
     */
    vertical?: boolean;
    /**
     * Whether the component is purely decorative. When true, accessibility-related attributes
     * are updated so that the rendered element is removed from the accessibility tree.
     */
    decorative?: boolean;
    /**
     * Variant.
     * @default "lowEmphasis"
     */
    variant?: Variant;
  }
>;

export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  function Divider(
    { vertical, decorative, variant = "lowEmphasis", className, ...props },
    ref
  ) {
    return (
      <div
        role={decorative ? undefined : "separator"}
        aria-orientation={vertical && !decorative ? "vertical" : undefined}
        {...props}
        className={cx(
          dividerClasses({ vertical: !!vertical, variant }),
          className
        )}
        ref={ref}
      />
    );
  }
);
