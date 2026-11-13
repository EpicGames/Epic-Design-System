import { createVar, globalStyle, style } from "@vanilla-extract/css";
import { calc } from "@vanilla-extract/css-utils";

/** The clipping surface's outer radius, inherited by its scroll container. */
export const popoverRadius = createVar();
/** Set from a menu family's surface tokens alongside `popoverSurface`. */
export const popoverBorderWidth = createVar();
export const popoverBorderColor = createVar();
export const popoverBackground = createVar();
export const popoverBlur = createVar();

/** The clipping popup: paints the surface independently of native scrollbars. */
export const popoverSurface = style({
  position: "relative",
  background: popoverBackground,
  WebkitBackdropFilter: popoverBlur,
  backdropFilter: popoverBlur,
});

/** The scrolling list inside `popoverSurface`, which keeps only its layout border. */
export const popoverScroller = style({});

globalStyle(`${popoverSurface}::after`, {
  content: '""',
  position: "absolute",
  inset: 0,
  boxSizing: "border-box",
  border: `${popoverBorderWidth} solid ${popoverBorderColor}`,
  borderRadius: "inherit",
  pointerEvents: "none",
  zIndex: 1,
});

globalStyle(`${popoverSurface} > ${popoverScroller}`, {
  borderColor: "transparent",
  background: "transparent",
  WebkitBackdropFilter: "none",
  backdropFilter: "none",
  clipPath: `inset(${popoverBorderWidth} round ${calc.subtract(popoverRadius, popoverBorderWidth)})`,
});
