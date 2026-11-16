import { cx } from "classix";
import React from "react";
import type { Props } from "../internal/htmlProps";
import { dividerOwnClasses } from "./dividerConstruction";
import type { DividerOwnProps } from "./DividerOwnProps";

export type DividerProps = Props<"div", DividerOwnProps>;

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
          dividerOwnClasses.root({ vertical: !!vertical, variant }),
          className
        )}
        ref={ref}
      />
    );
  }
);
