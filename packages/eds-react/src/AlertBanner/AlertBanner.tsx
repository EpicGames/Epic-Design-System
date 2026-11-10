"use client";

import { cx } from "classix";
import React from "react";
import InfoCircleFilledIcon from "@epicgames/eds-react/icons/InfoCircleFilledIcon";
import CheckCircleFilledIcon from "@epicgames/eds-react/icons/CheckCircleFilledIcon";
import ExclamationCircleFilledIcon from "@epicgames/eds-react/icons/ExclamationCircleFilledIcon";
import XMarkCircleFilledIcon from "@epicgames/eds-react/icons/XMarkCircleFilledIcon";
import { type PolymorphicProps } from "../base/Box";
import { overrideProps } from "../internal/overrideProps";
import { type LinkProps } from "../Link";
import { Text } from "../Text";
import { type IconProps } from "../Icon";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("AlertBanner");
import { XButton } from "../XButton";
import { useLocalization } from "../internal/useLocalization";
import { themeVars } from "../theme/themeVars.css";
import * as styles from "./AlertBanner.css";
import type { StatusVariants, IconColorVariants } from "./AlertBanner.css";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

export type AlertBannerProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<
    C,
    {
      /** Show close button. When set to true, also set `onClose` and `closeLabel`. */
      isDismissable?: boolean;
      /** Accessibility label for the close button. Use when `isDismissable` is set to true. */
      closeLabel?: string;
      /** The message. */
      message: React.ReactNode;
      /** `Link` component for alert link. */
      link?: React.ReactElement<LinkProps>;
      /** Icon, use for `neutral` banners only. */
      icon?: React.ReactElement<IconProps>;
      /** Icon color, use for `neutral` banners only. @default "default" */
      iconColor?: IconColorVariants;
      /** Sticky position. */
      sticky?: boolean;
      /** Close event handler. */
      onClose?: (
        e:
          | React.MouseEvent<HTMLButtonElement>
          | React.KeyboardEvent<HTMLDivElement>
          | React.KeyboardEvent<HTMLButtonElement>
      ) => void;
      /**
       * Alert status.
       * @default "informational"
       */
      status?: StatusVariants;
    }
  >;
// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const AlertBanner: <C extends React.ElementType = DefaultElement>(
  props: AlertBannerProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function AlertBanner<
  C extends React.ElementType,
>(props: AlertBannerProps<C>, ref: typeof props.ref) {
  const {
    as,
    status = "informational",
    message,
    link,
    isDismissable,
    closeLabel: _closeLabel, // Exclude from rootProps..
    onClose,
    icon,
    iconColor = "default",
    sticky,
    className,
    ...rootProps
  } = props;
  const { closeLabel } = useLocalization("AlertBanner", props);
  const Component = as || defaultElement;
  if (isDismissable && (!closeLabel || !onClose))
    logger.error("Please provide `closeLabel` and `onClose`.");
  if (icon && status !== "neutral")
    logger.error("Use of `icon` prop is only valid for `neutral` banner.");
  if (iconColor !== "default" && status !== "neutral")
    logger.error("Use of `iconColor` prop is only valid for `neutral` banner.");

  const icons: {
    [key in StatusVariants]: React.ReactNode;
  } = {
    neutral: icon
      ? overrideProps<IconProps>(icon, {
          _sizeVar: themeVars.feedback.icon.md,
          className: cx(
            icon.props.className,
            styles.iconClasses({ iconColor })
          ),
        })
      : null,
    informational: (
      <InfoCircleFilledIcon
        className={styles.icon}
        _sizeVar={themeVars.feedback.icon.md}
      />
    ),
    success: (
      <CheckCircleFilledIcon
        className={styles.icon}
        _sizeVar={themeVars.feedback.icon.md}
      />
    ),
    warning: (
      <ExclamationCircleFilledIcon
        className={styles.icon}
        _sizeVar={themeVars.feedback.icon.md}
      />
    ),
    critical: (
      <XMarkCircleFilledIcon
        className={styles.icon}
        _sizeVar={themeVars.feedback.icon.md}
      />
    ),
  };
  return (
    <Component
      {...rootProps}
      className={cx(styles.alertBannerClasses({ status, sticky }), className)}
      ref={ref}
      role={status === "critical" || status === "warning" ? "alert" : "status"}
    >
      {icons[status]}
      <div className={styles.contentContainer}>
        <Text className={styles.message} variant={"uiMD"}>
          {message}
        </Text>
        {link
          ? overrideProps(link, {
              className: cx(link.props.className, styles.link),
              size: "sm",
            })
          : null}
      </div>
      {isDismissable && (
        <div className={styles.buttonContainer}>
          <XButton
            size={"md"}
            inverse={status === "neutral" ? false : true}
            onClick={onClose}
            aria-label={closeLabel}
          />
        </div>
      )}
    </Component>
  );
});
