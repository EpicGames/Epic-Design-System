"use client";

import React from "react";
import { getDisabledClickHandlers } from "../../../internal/disabledClickHandlers";
import * as styles from "../1-ComboBox.css";
import { type Props } from "../../../internal/htmlProps";
import { UiChevronDownIcon } from "../../../internal/ChevronDownIcon";
import { UiChevronUpIcon } from "../../../internal/ChevronUpIcon";

export type ComboBoxButtonProps = Props<
  "div",
  {
    onPress?: () => void;
    open: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    menuPlacement?: string;
  }
>;

const ComboBoxButton = React.forwardRef<HTMLDivElement, ComboBoxButtonProps>(
  function ComboBoxButton(
    { onPress, open, disabled, readOnly, menuPlacement, ...props },
    ref
  ) {
    const isTop = menuPlacement?.startsWith("top");
    const showUpIcon = isTop ? !open || disabled : open && !disabled;

    return (
      <div
        aria-hidden
        className={styles.dropdownIndicator({ readOnly })}
        onMouseDown={
          onPress
            ? e => {
                onPress();
                e.stopPropagation();
                e.preventDefault();
              }
            : undefined
        }
        data-testid="combobox-button"
        {...props}
        ref={ref}
        {...getDisabledClickHandlers(disabled)}
      >
        {showUpIcon ? (
          <UiChevronUpIcon aria-hidden className={styles.icon()} />
        ) : (
          <UiChevronDownIcon aria-hidden className={styles.icon()} />
        )}
      </div>
    );
  }
);

export default ComboBoxButton;
