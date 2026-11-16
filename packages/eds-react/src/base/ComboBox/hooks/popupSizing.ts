import type React from "react";

/** CSSOM rejects the unitless numbers React would serialise as pixels. */
const cssLength = (value: string | number | undefined) =>
  typeof value === "number" ? `${value}px` : (value ?? "");

/** Keywords such as `none` or `fit-content`, which `min()` cannot take. */
const isCssKeyword = (value: string) => /^[a-z-]+$/i.test(value);

/** A bound the listbox gets from its styles or a class, or "" when it has none. */
const ownBound = (value: string | undefined) =>
  !value || value === "none" || value === "auto" || value === "0px"
    ? ""
    : value;

const popupSizeKeys = [
  "width",
  "minWidth",
  "maxWidth",
  "height",
  "minHeight",
  "maxHeight",
] as const;

/**
 * The consumer's `menuProps.style` minus its box sizing, which sizes the
 * clipping wrapper instead so the listbox fills it rather than sizing twice.
 */
export const listboxStyle = (
  style: React.CSSProperties | undefined
): React.CSSProperties | undefined => {
  if (!style) return style;
  const rest = { ...style };
  for (const key of popupSizeKeys) delete rest[key];
  return rest;
};

type PopupSizingInput = {
  menuStyle: React.CSSProperties | undefined;
  /** The popup width when the consumer sets none. */
  defaultWidth: string;
  availableHeight: number;
  virtualized: boolean | undefined;
  /** The listbox's computed bounds, which a consumer class may set. */
  listboxBounds?: Partial<
    Pick<CSSStyleDeclaration, "minHeight" | "minWidth" | "maxWidth">
  >;
};

/**
 * The box sizing for the clipping wrapper. Every property is returned, empty
 * when unset, so a value the consumer drops does not stay.
 */
export const popupSizing = ({
  menuStyle,
  defaultWidth,
  availableHeight,
  virtualized,
  listboxBounds = {},
}: PopupSizingInput): Record<(typeof popupSizeKeys)[number], string> => {
  const consumerMaxHeight = cssLength(menuStyle?.maxHeight);
  const fillHeight = virtualized ? "100%" : "";
  return {
    width: menuStyle?.width == null ? defaultWidth : cssLength(menuStyle.width),
    maxHeight: !consumerMaxHeight
      ? `${availableHeight}px`
      : isCssKeyword(consumerMaxHeight)
        ? consumerMaxHeight
        : `min(${availableHeight}px, ${consumerMaxHeight})`,
    height:
      menuStyle?.height == null ? fillHeight : cssLength(menuStyle.height),
    // The listbox's own bounds also bound the wrapper, so the clip never cuts it off.
    minHeight:
      cssLength(menuStyle?.minHeight) || ownBound(listboxBounds.minHeight),
    minWidth:
      cssLength(menuStyle?.minWidth) || ownBound(listboxBounds.minWidth),
    maxWidth:
      cssLength(menuStyle?.maxWidth) || ownBound(listboxBounds.maxWidth),
  };
};
