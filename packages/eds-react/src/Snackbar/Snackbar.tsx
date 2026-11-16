"use client";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cx } from "classix";
import React from "react";
import { Stack } from "../Stack";
import { XButton } from "../XButton";
import { Text } from "../Text";
import { type IconProps } from "../Icon";
import InfoCircleFilledIcon from "../icons/InfoCircleFilledIcon";
import CheckCircleFilledIcon from "../icons/CheckCircleFilledIcon";
import ExclamationCircleFilledIcon from "../icons/ExclamationCircleFilledIcon";
import XMarkCircleFilledIcon from "../icons/XMarkCircleFilledIcon";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Snackbar");
import { themeVars } from "../theme/themeVars.css";
import { type LinkProps } from "../Link";
import { overrideProps } from "../internal/overrideProps";
import { dimension_px_16 } from "../internal/tokenValues.css";
import { useLocalization } from "../internal/useLocalization";
import type { StatusVariants } from "./Snackbar.css";
import * as styles from "./Snackbar.css";

type OwnProps = {
  /** Title text. */
  title?: React.ReactNode;
  /** Message text. */
  message: React.ReactNode;
  /** ARIA label for close button. */
  closeLabel?: string;
  /** Hide X button in top right corner. */
  hideXButton?: boolean;
  /** Icon, available for "neutral" status snackbars only. */
  icon?: React.ReactElement<IconProps>;
  /** `Link` components for actions (max. 2). Provide a single `Link` or an array of two. `size`, `variant` and `className` props will be overridden. */
  actions?:
    | React.ReactElement<LinkProps>
    | [React.ReactElement<LinkProps>, React.ReactElement<LinkProps>];
  /** Called when snackbar is closed. */
  onOpenChange?: (open: boolean, id?: string) => void;
  /** Time in milliseconds that snackbar should remain visible for. Overrides value given to `EDSProvider`. */
  duration?: number;
  /** This is called after the last animation finishes when the snackbar is closing. */
  onCloseAnimationEnd?: (e: React.AnimationEvent<HTMLLIElement>) => void;
  /**
   * Snackbar status.
   * @default "neutral"
   */
  status?: StatusVariants;
};

export type SnackbarProps = Omit<
  React.ComponentPropsWithRef<typeof ToastPrimitive.Root>,
  keyof OwnProps
> &
  OwnProps;

export const Snackbar = React.forwardRef<HTMLLIElement, SnackbarProps>(
  function SnackBar(props, ref) {
    const {
      actions: actionsProp,
      className,
      closeLabel: _closeLabel, // Exclude from rootProps..
      hideXButton,
      icon,
      id,
      message,
      onAnimationEnd,
      onCloseAnimationEnd,
      onOpenChange,
      status = "neutral",
      style,
      title,
      ...rootProps
    } = props;

    const { closeLabel } = useLocalization("Snackbar", props);

    if (!hideXButton && !closeLabel)
      logger.error("Please set `closeLabel` prop for screen readers.");

    if (icon && status !== "neutral")
      logger.error("`icon` prop is ignored if `status` is " + status + ".");

    const [snackbarInnerHeight, setSnackbarInnerHeight] =
      React.useState<number>(0);

    // Measure content height when the content node attaches. Radix Toast may
    // render the root's content one or more commits after this component
    // mounts (it registers its viewport in a transition), so a one-shot mount
    // effect can run before the node exists and leave the height at 0.
    const measureSnackbarInner = React.useCallback(
      (node: HTMLDivElement | null) => {
        if (node)
          setSnackbarInnerHeight(
            node.getBoundingClientRect().height + parseInt(dimension_px_16) // To be able to have the gap between snackbars (with margin-bottom)
          );
      },
      []
    );

    const statusIcon = {
      neutral: (icon &&
        overrideProps<IconProps>(icon, {
          _sizeVar: themeVars.feedback.icon.xl,
        })) || <InfoCircleFilledIcon _sizeVar={themeVars.feedback.icon.xl} />,
      success: (
        <CheckCircleFilledIcon
          color="success"
          _sizeVar={themeVars.feedback.icon.xl}
        />
      ),
      warning: (
        <ExclamationCircleFilledIcon
          color="warning"
          _sizeVar={themeVars.feedback.icon.xl}
        />
      ),
      critical: (
        <XMarkCircleFilledIcon
          color="critical"
          _sizeVar={themeVars.feedback.icon.xl}
        />
      ),
    }[status];

    let actions: ReturnType<typeof overrideProps>[] = [];
    if (actionsProp) {
      actions = (Array.isArray(actionsProp) ? actionsProp : [actionsProp]).map(
        action =>
          overrideProps(action, {
            size: "sm",
            variant: "secondary",
            className: styles.actionLink,
          })
      );
    }

    return (
      <ToastPrimitive.Root
        {...rootProps}
        ref={ref}
        id={id}
        className={cx(styles.root, className)}
        style={{
          ...style,
          height: snackbarInnerHeight, // Set maxHeight from 0 to the content height for transition animation.
        }}
        onAnimationEnd={(e: React.AnimationEvent<HTMLLIElement>) => {
          if (onCloseAnimationEnd && e.animationName === styles.shrink)
            onCloseAnimationEnd(e);
          if (onAnimationEnd) onAnimationEnd(e);
        }}
        onOpenChange={
          onOpenChange ? (e: boolean) => onOpenChange(e, id) : undefined
        }
        data-testid="eds-snackbar"
      >
        <Stack
          ref={measureSnackbarInner}
          justify="space-between"
          direction="row"
          _gapVar={themeVars.feedback.gap}
          noWrap
          className={styles.innerContainer({ status })}
        >
          <Stack
            noWrap
            direction="row"
            _gapVar={themeVars.feedback.gap}
            align={!title ? "center" : "start"}
          >
            {statusIcon}
            <Stack gap={0}>
              {title && (
                <ToastPrimitive.Title asChild>
                  <Text
                    variant="uiLGBold"
                    style={{
                      padding: `${themeVars.feedback.padding.title} 0`,
                    }}
                  >
                    {title}
                  </Text>
                </ToastPrimitive.Title>
              )}
              <ToastPrimitive.Description asChild>
                <Text
                  variant="uiMD"
                  style={{
                    padding: `${themeVars.feedback.padding.message} 0`,
                  }}
                >
                  {message}
                </Text>
              </ToastPrimitive.Description>
            </Stack>
          </Stack>
          <Stack
            direction="row"
            _gapVar={themeVars.feedback.gap}
            align={!title ? "center" : "start"}
            noWrap
          >
            {actions.length !== 0 && actions}
            {!hideXButton && (
              <div className={styles.buttonContainer}>
                <XButton
                  as={ToastPrimitive.Close}
                  aria-label={closeLabel}
                  size="md"
                />
              </div>
            )}
          </Stack>
        </Stack>
      </ToastPrimitive.Root>
    );
  }
);
