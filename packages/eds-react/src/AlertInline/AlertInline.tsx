"use client";

import { cx } from "classix";
import React from "react";
import InfoCircleFilledIcon from "@epicgames/eds-react/icons/InfoCircleFilledIcon";
import CheckCircleFilledIcon from "@epicgames/eds-react/icons/CheckCircleFilledIcon";
import ExclamationCircleFilledIcon from "@epicgames/eds-react/icons/ExclamationCircleFilledIcon";
import XMarkCircleFilledIcon from "@epicgames/eds-react/icons/XMarkCircleFilledIcon";
import { type PolymorphicProps } from "../base/Box";
import { type LinkProps } from "../Link";
import { Text } from "../Text";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("AlertInline");
import { XButton } from "../XButton";
import { overrideProps } from "../internal/overrideProps";
import { useLocalization } from "../internal/useLocalization";
import { themeVars } from "../theme/themeVars.css";
import {
  alertInlineOwnClasses,
  type EmphasisVariants,
  type StatusVariants,
} from "./alertInlineConstruction";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

const icons: {
  [key in StatusVariants]: React.ReactNode;
} = {
  informational: (
    <InfoCircleFilledIcon
      _sizeVar={themeVars.feedback.icon.xl}
      className={alertInlineOwnClasses.icon}
    />
  ),
  success: (
    <CheckCircleFilledIcon
      _sizeVar={themeVars.feedback.icon.xl}
      className={alertInlineOwnClasses.icon}
    />
  ),
  warning: (
    <ExclamationCircleFilledIcon
      _sizeVar={themeVars.feedback.icon.xl}
      className={alertInlineOwnClasses.icon}
    />
  ),
  critical: (
    <XMarkCircleFilledIcon
      _sizeVar={themeVars.feedback.icon.xl}
      className={alertInlineOwnClasses.icon}
    />
  ),
};

export type AlertInlineProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<
    C,
    {
      /** Show close button. When set to true, also set `onClose` and `closeLabel`. */
      isDismissable?: boolean;
      /** Accessibility label for the close button. Use when `isDismissable` is set to true. */
      closeLabel?: string;
      /** The title. Used together with `message`. */
      title?: React.ReactNode;
      /** The message. */
      message: React.ReactNode;
      /** `Link` components for alert link (max. 2). Provide a single `Link` or an array of two. */
      links?:
        | React.ReactElement<LinkProps>
        | [React.ReactElement<LinkProps>, React.ReactElement<LinkProps>];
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
      /**
       * Emphasis variant.
       * @default "low"
       */
      emphasis?: EmphasisVariants;
    }
  >;
// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const AlertInline: <C extends React.ElementType = DefaultElement>(
  props: AlertInlineProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function AlertInline<
  C extends React.ElementType,
>(props: AlertInlineProps<C>, ref: typeof props.ref) {
  const {
    as,
    status = "informational",
    emphasis = "low",
    title,
    message,
    links: linksProp,
    isDismissable,
    closeLabel: _closeLabel, // Exclude from rootProps..
    onClose,
    className,
    ...rootProps
  } = props;
  const { closeLabel } = useLocalization("AlertInline", props);
  const Component = as || defaultElement;

  if (title && !message) {
    logger.error("Please provide `message` when having `title`.");
  }

  if (isDismissable && (!closeLabel || !onClose))
    logger.error("Please provide `closeLabel` and `onClose`.");

  let links: ReturnType<typeof overrideProps>[] = [];
  if (linksProp) {
    links = (Array.isArray(linksProp) ? linksProp : [linksProp]).map(
      (link, index) =>
        overrideProps<LinkProps>(link, {
          key: `alert-link-${index}`,
          size: "sm",
          className: cx(
            React.isValidElement(link) ? link.props.className : undefined,
            alertInlineOwnClasses.link
          ),
        })
    );
  }

  return (
    <Component
      {...rootProps}
      className={cx(
        alertInlineOwnClasses.root({ status, emphasis }),
        className
      )}
      ref={ref}
      role={status === "critical" || status === "warning" ? "alert" : "status"}
    >
      {icons[status]}
      <div className={alertInlineOwnClasses.contentContainer}>
        {title && (
          <div className={alertInlineOwnClasses.titleContainer}>
            <Text variant={"uiLGBold"} className={alertInlineOwnClasses.title}>
              {title}
            </Text>
          </div>
        )}
        <div className={alertInlineOwnClasses.messageContainer}>
          <Text className={alertInlineOwnClasses.message} variant={"uiMD"}>
            {message}
          </Text>
        </div>
        {links.length !== 0 && (
          <div className={alertInlineOwnClasses.linkContainer}>{links}</div>
        )}
      </div>
      {isDismissable && (
        <div className={alertInlineOwnClasses.buttonContainer}>
          <XButton
            size={"md"}
            inverse={emphasis === "high" ? true : false}
            onClick={onClose}
            aria-label={closeLabel}
            aria-hidden={false}
          />
        </div>
      )}
    </Component>
  );
});
