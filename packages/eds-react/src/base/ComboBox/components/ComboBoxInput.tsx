import React from "react";
import { cx } from "classix";
import type { Props } from "../../../internal/htmlProps";
import * as styles from "../1-ComboBox.css";

export type ComboBoxInputProps = Props<"input">;

const ComboBoxInput = React.forwardRef<HTMLInputElement, ComboBoxInputProps>(
  function ComboBoxInput({ readOnly, ...rootProps }, ref) {
    return (
      <input
        ref={ref}
        aria-autocomplete={readOnly ? undefined : "list"}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        data-testid="combobox-input"
        readOnly={readOnly}
        {...rootProps}
        className={cx(styles.inputText, rootProps?.className)}
      />
    );
  }
);

export default ComboBoxInput;
