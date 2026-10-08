import React from "react";
import { cx } from "classix";
import type { Props } from "../../../internal/htmlProps";
import * as styles from "../1-ComboBox.css";

export type ComboBoxTextProps = Props<"span", { placeholder?: string }>;

const ComboBoxText = React.forwardRef<HTMLSpanElement, ComboBoxTextProps>(
  function ComboBoxText({ children: label, placeholder, ...props }, ref) {
    return (
      <span
        ref={ref}
        {...props}
        className={cx(styles.inputText, props.className)}
        data-placeholder={Boolean(!label && placeholder)}
      >
        {label || placeholder || null}
      </span>
    );
  }
);

export default ComboBoxText;
