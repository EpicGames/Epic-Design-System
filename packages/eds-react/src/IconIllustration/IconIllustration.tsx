"use client";

import React, { useId } from "react";
import { cx } from "classix";
// eslint-disable-next-line @typescript-eslint/no-restricted-imports
import { assignInlineVars } from "@vanilla-extract/dynamic";
import type { Props } from "../internal/htmlProps";
import { themeVars, type DimensionTokens } from "../theme/themeVars.css";
import {
  iconIllustrationClasses,
  glowLayer,
  svgStyle,
  type Variants,
  iconSizeVar,
} from "./IconIllustration.css";
import { GradientFill, type GradientFillProps } from "./GradientFill";
import { useAnimationProps } from "./useAnimationProps";

type BaseIconIllustrationProps = {
  /**
   * The icon to be displayed.
   *
   * Accepts any icon from the `@epicgames/eds-react` library
   */
  icon: React.ReactElement;
  /**
   * Size of the icon.
   *
   * Accepts either one of the predefined sizes (`"sm"`. `"md"`, or `"lg"`) or a dimension token number.
   * @default "md"
   * */
  size?: Variants["size"] | DimensionTokens;
  /**
   * Enables the _glow_ effect.
   * @default false
   */
  glow?: Variants["glow"];
  /**
   * Applies the _glow_ effect on hover.
   * @default false
   */
  glowOnHover?: boolean;
  /**
   * A gradient from the EDS tokens used as fill for the icon.
   * @default "blue"
   */
  color?: GradientFillProps["color"];
  /**
   * Optional props passed to the underlying `<svg />` element.
   */
  svgProps?: React.SVGProps<SVGSVGElement>;
  /** @internal **/
  _sizeVar?: string;
};

export type IconIllustrationProps = Omit<
  Props<"div", BaseIconIllustrationProps>,
  "children"
>;

// Regardless of the visual size of `IconIllustration`, the underlying SVG has a fixed size and viewBox
// Below are the inner pixel measurements for the SVG.
const iconScale = 3;
const iconSize = 24 * iconScale; // Default `<Icon />` is 24x24px. Scaled up for more granular control of effects
const margin = iconSize / 4; // Add extra 25% SVG space around the icon mask, so effects are not cropped
const height = iconSize + margin * 2; // Height of the SVG and viewBox
const width = iconSize + margin * 2; // Width of the SVG and viewBox
const spotlightOffsetX = margin * 1.25; // Horizontal position of the "spotlight" effect

const sizeVariants = Object.keys(
  iconIllustrationClasses.classNames.variants.size
);

export const IconIllustration = React.forwardRef<
  HTMLDivElement,
  IconIllustrationProps
>(function IconIllustration(
  {
    size = "md",
    glow: glowProp,
    glowOnHover: glowOnHoverProp = false,
    icon,
    color,
    className,
    svgProps,
    _sizeVar,
    style: styleProp,
    ...props
  },
  ref
) {
  const maskId = useId();
  const filledShapeId = useId();
  const fillGradientId = useId();
  const glowGradientId = useId();
  const glowFilterId = useId();
  const blendFilterId = useId();

  const isSizeVariant =
    !_sizeVar && typeof size === "string" && sizeVariants.includes(size);

  // `glowProp` overrides `glowOnHoverProp`
  const glowOnHover = typeof glowProp !== "undefined" ? false : glowOnHoverProp;
  const [glow, setGlow] = React.useState(glowProp ?? false);
  React.useEffect(() => setGlow(glowProp ?? false), [glowProp]);

  const tiltProps = useAnimationProps({
    animate: glow,
    duration: "3s",
    introDuration: "1s",
    transforms: ["rotate(-5deg)", "rotate(5deg)"],
    delayStart: "0.3s",
  });

  const swingProps = useAnimationProps({
    animate: glow,
    duration: "0.8s",
    introDuration: "0.5s",
    transforms: ["translateY(-5%)", "translateY(-2%)"],
  });

  const style: React.CSSProperties = React.useMemo(
    () => ({
      ...styleProp,
      ...(!isSizeVariant &&
        assignInlineVars({
          // @ts-expect-error `isSizeVariant` ensures `size` is a valid key
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          [iconSizeVar]: _sizeVar || themeVars.size.dimension[size],
        })),
    }),
    [_sizeVar, isSizeVariant, size, styleProp]
  );

  return (
    <div
      {...props}
      className={cx(
        iconIllustrationClasses({
          size: isSizeVariant ? size : undefined,
          glow,
        }),
        className
      )}
      style={style}
      {...(glowOnHover && {
        onMouseEnter: e => {
          props.onMouseEnter?.(e);
          setGlow(true);
        },
        onMouseLeave: e => {
          props.onMouseLeave?.(e);
          setGlow(false);
        },
      })}
      ref={ref}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        {...svgProps}
        className={cx(svgStyle, svgProps?.className)}
      >
        <defs>
          <GradientFill
            id={fillGradientId}
            color={color}
            x1={1 - margin / width}
            x2={margin / width}
            y1={0.5}
            y2={1}
          />
          <radialGradient id={glowGradientId}>
            <stop offset="0%" stopColor="#ffffff66" />
            <stop offset="100%" stopColor="#ffffff00" />
          </radialGradient>
          <filter id={glowFilterId}>
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={`${margin / 3} ${margin / 4}`}
            />
            <feComponentTransfer>
              <feFuncA type="linear">
                {glow && (
                  <animate
                    attributeName="slope"
                    values="0.65;0.9;0.65"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                )}
              </feFuncA>
            </feComponentTransfer>
          </filter>
          <filter id={blendFilterId}>
            <feBlend mode="multiply" in2="SourceGraphic" />
          </filter>
          <mask id={maskId}>
            <g transform={`translate(${margin} ${margin}) scale(${iconScale})`}>
              {icon}
            </g>
          </mask>
          <circle
            id={filledShapeId}
            mask={`url(#${maskId})`}
            fill={`url(#${fillGradientId})`}
            r={Math.min(width, height) / 2}
            cx={width / 2}
            cy={height / 2}
          />
        </defs>
        <g {...swingProps}>
          <g {...tiltProps}>
            <use
              href={`#${filledShapeId}`}
              filter={`url(#${glowFilterId})`}
              className={glowLayer}
            />
            <use href={`#${filledShapeId}`} />
            <g mask={`url(#${maskId})`} filter={`url(#${blendFilterId})`}>
              <g className={glowLayer}>
                <circle
                  r={margin}
                  cy={height / 2}
                  cx={spotlightOffsetX}
                  fill={`url(#${glowGradientId})`}
                />
                <circle
                  r={margin}
                  cy={height / 2}
                  cx={width - spotlightOffsetX}
                  fill={`url(#${glowGradientId})`}
                />
                {glow && (
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from={`0 ${width / 2} ${height / 2}`}
                    to={`360 ${width / 2} ${height / 2}`}
                    dur="5s"
                    repeatCount="indefinite"
                  />
                )}
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
});
