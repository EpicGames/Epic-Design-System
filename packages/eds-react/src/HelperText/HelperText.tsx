import React from "react";
import { cx } from "classix";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import { Text, type TextProps } from "../Text";
import { helperTextOwnClasses, type Variants } from "./helperTextConstruction";

export type HelperTextProps = {
  /** Display with error color and icon. */
  error?: boolean;
  /** Disabled state. */
  disabled?: boolean;
  /**
   * Size. Pass `false` to remove the built-in size styles, including the
   * typography, so they can be driven responsively via `className`.
   * @default "sm"
   */
  size?: Variants["size"] | false;
} & Omit<TextProps<"div">, "variant">;

export const HelperText = React.forwardRef<HTMLDivElement, HelperTextProps>(
  function HelperText(
    { error, disabled, className, size = "sm", children, ...props },
    ref
  ) {
    return (
      <Text
        as="div" // div instead of span since `children` can contain paragraphs.
        className={cx(helperTextOwnClasses.root({ disabled }), className)}
        color={error ? "critical" : "secondary"}
        // Opting out drops the typography too, rather than leaving a size's
        // ramp silently applied. `inherit` applies none.
        variant={size === false ? "inherit" : size === "sm" ? "uiSM" : "uiMD"}
        ref={ref}
        {...props}
      >
        <div className={helperTextOwnClasses.container}>
          {error && (
            <ExclamationTriangleFilledIcon
              className={helperTextOwnClasses.errorIcon({ size })}
            />
          )}
          <span className={helperTextOwnClasses.label}>
            {children /* Wrapped to not apply flex on children */}
          </span>
        </div>
      </Text>
    );
  }
);
