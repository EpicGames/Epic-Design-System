"use client";

import React from "react";
import { cx } from "classix";
import { VisuallyHidden } from "react-aria";
import type { PolymorphicProps } from "../internal/htmlProps";
import { Skeleton } from "../Skeleton";
import { Stack } from "../Stack";
import { Text } from "../Text";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import { useLocalization } from "../internal/useLocalization";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Card");
import * as styles from "./Card.css";
import type { Variant } from "./Card.css";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;
const defaultClickElement = "a";
type DefaultClickElement = typeof defaultClickElement;

type ImageModes = "single" | "multi";

export type CardProps<
  RootComponent extends React.ElementType = DefaultElement,
  ClickComponent extends React.ElementType = DefaultClickElement,
  ImageMode extends ImageModes = "single",
> = PolymorphicProps<
  RootComponent,
  {
    /**
     * Image mode.
     * @default "single"
     */
    imageMode?: ImageMode;
    /** Images. */
    images?: ImageMode extends "single" ? React.ReactNode : React.ReactElement;
    /** Aspect ratio for the image(s) container. */
    imageAspectRatio?: "16:9" | "4:3" | "1:1" | "3:4";
    /** Props for click overlay (eg. "href" or "as"). */
    clickOverlayProps?: PolymorphicProps<ClickComponent>;
    /** Card eyebrow text. */
    eyebrow?: React.ReactNode;
    /** Card title. */
    title?: React.ReactNode;
    /**
     * Heading level for the title.
     * @default "h2"
     */
    titleLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    /** Card description. */
    description?: React.ReactNode;
    /** Custom content to display below texts. */
    customContent?: React.ReactNode;
    /** Custom image container class name */
    imagesClassName?: string;
    /** Custom bottom container class name */
    contentClassName?: string;
    /**
     * Card variant.
     * @default "outline"
     */
    variant?: Variant;
    /** Display a loading skeleton. */
    loading?: boolean;
    /** Accessibility label for loading state. */
    loadingLabel?: string;
    /** Accessibility label for the card. Provides a descriptive name for screen readers. */
    "aria-label"?: string;
  },
  "children"
>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Card: <
  RootComponent extends React.ElementType = DefaultElement,
  ClickComponent extends React.ElementType = DefaultClickElement,
  ImageMode extends ImageModes = "single",
>(
  props: CardProps<RootComponent, ClickComponent, ImageMode>
) => React.ReactElement | null = React.forwardRef(function Card<
  RootComponent extends React.ElementType = DefaultElement,
  ClickComponent extends React.ElementType = DefaultClickElement,
  ImageMode extends ImageModes = "single",
>(
  props: CardProps<RootComponent, ClickComponent, ImageMode>,
  ref: typeof props.ref
) {
  const {
    as,
    className,
    clickOverlayProps,
    contentClassName,
    customContent,
    description,
    eyebrow,
    imageAspectRatio,
    imageMode = "single",
    images,
    imagesClassName,
    loading,
    loadingLabel: _loadingLabel, // Exclude from rootProps..
    title,
    titleLevel = "h2",
    variant = "outline",
    "aria-label": ariaLabel,
    ...rootProps
  } = props;

  // Generate unique ID for aria-describedby relationship
  const descriptionId = React.useId();

  const { loadingLabel } = useLocalization("Card", props);
  if (loading) {
    if (!loadingLabel)
      logger.error(
        `Provide an accessible \`loadingLabel\` when \`loading\` is true.`
      );
  } else if (!title || !images || !clickOverlayProps) {
    logger.error(
      `Provide \`title\`, \`images\` and  \`clickOverlayProps\` props when \`loading\` is false.`
    );
  }

  const Component = as || defaultElement;
  const { as: clickAs, ...clickOverlayRestProps } = clickOverlayProps ?? {};
  const ClickComponent = loading ? "div" : clickAs || defaultClickElement;

  return (
    <Component
      {...rootProps}
      className={cx(
        className,
        styles.root({
          variant: loading ? "solid" : variant,
          loading: !!loading,
        })
      )}
      ref={ref}
    >
      <div
        className={cx(
          imagesClassName,
          styles.imageContainer({
            aspectRatio: imageAspectRatio,
            imageMode,
          })
        )}
      >
        {!loading && images}
      </div>
      <Stack
        direction="column"
        gap={4}
        className={cx(contentClassName, styles.bottomContainer)}
      >
        {!loading && eyebrow ? (
          <Text
            className={styles.eyebrow}
            variant="eyebrowSM"
            color="secondary"
          >
            {eyebrow}
          </Text>
        ) : null}
        {/** @ts-ignore false-positive **/}
        <ClickComponent
          {...clickOverlayRestProps}
          className={cx(clickOverlayProps?.className, styles.clickOverlay)}
          {...(loading && {
            "aria-busy": true,
            ...getDisabledClickHandlers<HTMLDivElement>(true),
            tabIndex: 0,
          })}
          {...(!loading && {
            ...(description && {
              "aria-describedby": descriptionId,
            }),
            ...(ariaLabel && {
              "aria-label": ariaLabel,
            }),
          })}
        >
          {loading ? (
            <VisuallyHidden>{loadingLabel}</VisuallyHidden>
          ) : (
            <Text as={titleLevel} variant="headingSM">
              {title}
            </Text>
          )}
        </ClickComponent>
        {!loading ? (
          <>
            {description ? (
              <Text variant="uiMD" color="secondary" id={descriptionId}>
                {description}
              </Text>
            ) : null}
            {customContent ? (
              <div className={styles.customContentContainer}>
                {customContent}
              </div>
            ) : null}
          </>
        ) : (
          <Skeleton variant="text" lines={2} />
        )}
      </Stack>
    </Component>
  );
});
