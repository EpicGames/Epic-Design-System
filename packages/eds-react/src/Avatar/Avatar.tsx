"use client";

import React from "react";
import { cx } from "classix";
import { VisuallyHidden } from "../base/VisuallyHidden";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Avatar");
import { Text } from "../Text";
import type { TextVariantType } from "../Text/Text.css";
import { type IconProps } from "../Icon";
import { UserIcon } from "../icons/UserIcon";
import type { PolymorphicProps } from "../internal/htmlProps";
import { useLocalization } from "../internal/useLocalization";
import * as styles from "./Avatar.css";
import { type AvatarVariantSize, type AvatarVariantColor } from "./Avatar.css";
import { Status } from "./Status";
import type { StatusVariantStatus } from "./Status.css";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;
type AvatarOwnProps = {
  /** Label e.g. name of a user like "Bob Smith". The initial will be displayed if `icon` or `image` props are not given. */
  label: string;
  /**
   * Icon to show. If set to `true`, a `<UserIcon />` will be shown. When set to `true` and the `image` prop is set, the `<UserIcon />`
   * will be rendered as placeholder while the image is loading.
   */
  icon?: React.ReactNode;
  /**
   * The color.
   * @default "gray"
   */
  color?: AvatarVariantColor;
  /** Image src to load. While image is loading, the initial of `label` will be used as placeholder or `<UserIcon />` is shown depending on if `icon` prop is `true` or `false`. */
  image?: string;
  /** Display status indicator. Possible values: "online", "offline", "dnd", "away". */
  status?: StatusVariantStatus;
  /** ARIA label connected to the status indicator, e.g. "online", "away", "do not disturb". */
  statusLabel?: string;
  /** Hide label. */
  hideLabel?: boolean;
  /**
   * Force interactive variant when using a custom component with `as` prop.
   * @default as === "button" || as === "a"
   */
  interactive?: boolean;
  /**
   * Disabled.
   * @deprecated Will be removed in v4
   */
  disabled?: boolean;
  /**
   * Size.
   * @default "md"
   */
  size?: AvatarVariantSize;
};

export type AvatarProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, AvatarOwnProps>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Avatar: <C extends React.ElementType = DefaultElement>(
  props: AvatarProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function Avatar<
  C extends React.ElementType,
>(props: AvatarProps<C>, ref: typeof props.ref) {
  const {
    as,
    status,
    statusLabel: _statusLabel, // Exclude from rootProps..
    className,
    color = "gray",
    disabled = false,
    hideLabel,
    icon = false,
    image,
    interactive = as === "button" || as === "a",
    label,
    size = "md",
    ...rootProps
  } = props;
  const { statusLabel } = useLocalization("Avatar", props);

  const [imageLoaded, setImageLoaded] = React.useState(false);
  React.useEffect(() => {
    setImageLoaded(false);
  }, [image]);

  const imgRef = React.createRef<HTMLImageElement>();
  React.useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setImageLoaded(true);
    }
  }, [imgRef]);

  const textVariant: {
    [key in AvatarVariantSize]: TextVariantType;
  } = {
    "2xl": "paragraphXL",
    xl: "paragraphLG",
    lg: "paragraphMD",
    md: "paragraphSM",
    sm: "paragraphXS",
  };

  const initial = Array.from((label && label.trim()) || "")[0];

  if (status && !statusLabel)
    logger.error(
      "If status is enabled, you need to provide `statusLabel` for accessibility purposes."
    );
  const iconWithSize =
    React.isValidElement<IconProps>(icon) &&
    React.cloneElement(icon, {
      className: cx(icon.props.className, styles.avatarIconClasses({ size })),
    });
  const showDefaultIcon = icon === true;
  const showInitial = (image && !imageLoaded && !icon) || (!image && !icon);
  const Component = as || defaultElement;
  return (
    <Component
      {...rootProps}
      className={cx(
        className,
        styles.avatarWrapper({ size, disabled }),
        interactive && styles.interactive
      )}
      ref={ref}
    >
      <span className={styles.avatarContainer} aria-hidden>
        <span
          className={cx(
            styles.avatarClasses({
              size,
              color: image ? undefined : color,
              initial: showInitial,
              badge: Boolean(status),
              image: Boolean(image && imageLoaded),
            }),
            interactive && styles.interactive
          )}
        >
          {iconWithSize}
          {image && (
            <img
              alt=""
              className={cx(styles.image, !imageLoaded && styles.hidden)}
              onLoad={() => setImageLoaded(true)}
              ref={imgRef}
              src={image}
            />
          )}
          {!imageLoaded && showDefaultIcon && (
            <UserIcon className={styles.avatarIconClasses({ size })} />
          )}
          {showInitial && initial}
        </span>
        {status && <Status size={size} status={status} />}
      </span>
      {label &&
        (hideLabel ? (
          <VisuallyHidden>{label}</VisuallyHidden>
        ) : (
          <Text
            className={styles.avatarLabelClasses({ size, disabled })}
            variant={textVariant[size]}
          >
            {label}
          </Text>
        ))}
      {status && <VisuallyHidden>{statusLabel}</VisuallyHidden>}
    </Component>
  );
});
