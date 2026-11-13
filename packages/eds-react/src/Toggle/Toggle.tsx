"use client";

import React from "react";
import { cx } from "classix";
import * as BaseToggle from "@radix-ui/react-toggle";
import * as BaseToggleGroup from "@radix-ui/react-toggle-group";
import type { Props } from "../internal/htmlProps";
import { Stack } from "../Stack";
import { VisuallyHidden } from "../base/VisuallyHidden";
import { overrideProps } from "../internal/overrideProps";
import { Text } from "../Text";
import { XButton } from "../XButton";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Toggle");
import { useLocalization } from "../internal/useLocalization";
import { type IconProps } from "../Icon";
import { Tooltip, type TooltipProps } from "../Tooltip";
import { themeVars } from "../theme/themeVars.css";
import { useControlled } from "../internal/useControlled";
import * as styles from "./Toggle.css";
import type { Variants } from "./Toggle.css";

type ToggleOwnProps = {
  /** Label text. */
  label: React.ReactNode;
  /** Icon. */
  icon?: React.ReactNode;
  /**
   * Component size.
   * @default "md"
   */
  size?: Variants["size"];
  /** Display as selected (controlled). */
  selected?: boolean;
  /** Display as selected initially (uncontrolled). */
  defaultSelected?: boolean;
  /** Display remove button. */
  removable?: boolean;
  /**
   * Shape variant.
   * @default "round"
   */
  shape?: Variants["shape"];
  /** Event handler for selection state change when not inside a group. */
  onChange?: (selected: boolean) => void;
  /** Event handler which is called when remove button is pressed. */
  onRemove?: (
    e: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLButtonElement>
  ) => void;
  /** Accessibility label for the remove action. Should be something like `Remove with backspace or delete key`. */
  removeLabel?: string;
  /** Disabled the toggle button. */
  disabled?: boolean;
  /** Value used to uniquely identify the `Toggle` within a `ToggleGroup`. */
  value?: string;
  /** @ignore */
  _inGroup?: boolean;
  /**
   * Layout.
   * @default "icon-and-label"
   */
  layout?: "icon-and-label" | "icon-only" | "label-only";
  /** Props passed to the default tooltip used for icon-only toggle buttons. */
  tooltipProps?: Partial<TooltipProps>;
};

export type ToggleProps = Props<"button", ToggleOwnProps>;

export const Toggle = React.forwardRef(function Toggle(
  props: ToggleProps,
  ref: typeof props.ref
) {
  const {
    className,
    disabled,
    icon: iconProp,
    label,
    layout = "icon-and-label",
    onRemove,
    onChange,
    removable,
    removeLabel: _removeLabel, // We don't want it in rootProps.
    shape = "round",
    selected: selectedProp,
    defaultSelected,
    size = "md",
    value = "",
    tooltipProps,
    _inGroup,
    ...rootProps
  } = props;

  const [selected, onPressedChange] = useControlled({
    value: selectedProp,
    onChange,
    defaultValue: defaultSelected,
    componentName: "Toggle",
    stateVariableName: "selected",
  });

  if (!label && !rootProps["aria-label"] && !rootProps["aria-labelledby"]) {
    logger.error(
      "Please provide `label`, `aria-label` or `aria-labelledby` for accessibility."
    );
  }

  if (layout === "icon-only" && !iconProp) {
    logger.error("Please provide icon when using this layout:", layout);
  }

  const { removeLabel } = useLocalization("Toggle", props);

  if (removable && !removeLabel) logger.error("Please provide `removeLabel`.");

  const onKeyDown =
    removable && onRemove
      ? (e: React.KeyboardEvent<HTMLButtonElement>) => {
          if (e.key === "Backspace" || e.key === "Delete") {
            onRemove(e);
          }
        }
      : undefined;

  const content = (
    <>
      <Stack
        direction="row"
        align="center"
        _gapVar={
          {
            lg: themeVars.selection.gap.internal.xl,
            md: themeVars.selection.gap.internal.lg,
            sm: themeVars.selection.gap.internal.md,
          }[size]
        }
      >
        {layout !== "label-only" &&
          iconProp &&
          overrideProps<IconProps>(iconProp, {
            _sizeVar: {
              lg: themeVars.selection.icon.external.xl,
              md: themeVars.selection.icon.external.lg,
              sm: themeVars.selection.icon.external.md,
            }[size],
          })}
        {label && layout !== "icon-only" && (
          <Text
            variant={size === "sm" ? "uiSM" : "uiMD"}
            className={styles.label}
          >
            {label}
          </Text>
        )}
      </Stack>
      {removeLabel && onRemove && (
        <VisuallyHidden>. {removeLabel}</VisuallyHidden>
      )}
      {removable ? (
        <XButton
          as="div"
          className={styles.xButtonClass}
          aria-hidden
          disabled={disabled}
          inverse={selected && !disabled}
          size={size === "sm" ? "sm" : "md"}
          onClick={e => {
            e.stopPropagation();
            if (onRemove) onRemove(e);
          }}
          noDisabledOpacity
        />
      ) : null}
    </>
  );

  const baseProps = {
    disabled,
    onPressedChange,
    onKeyDown,
    ...rootProps,
    className: cx(
      styles.root({
        size,
        removable: !!removable,
        shape,
      }),
      className
    ),
    children: content,
    ref,
  };

  let toggle;
  if (_inGroup) {
    toggle = <BaseToggleGroup.Item value={value} {...baseProps} />;
  } else {
    toggle = <BaseToggle.Root pressed={selected} {...baseProps} />;
  }

  return layout === "icon-only" ? (
    <Tooltip label={label} {...tooltipProps}>
      {toggle}
    </Tooltip>
  ) : (
    toggle
  );
});
