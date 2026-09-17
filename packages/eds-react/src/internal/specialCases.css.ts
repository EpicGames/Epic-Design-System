import { generateIdentifier } from "@vanilla-extract/css";

/**
 * Prevents `Link` from [inheriting styles from parent](../Link/Link.css.ts).
 */
export const noInlineLink = generateIdentifier("noInlineLink");

/**
 * Special styles for `<PaginationItem as={`Link`} />`
 */
export const linkForPagination = generateIdentifier("linkForPagination");

/**
 * [Skips Icon alignment adjustments](../Icon/Icon.css.ts) when inside PaginationItem.
 *
 * Used to avoid loading PaginationItem styles just for Icon
 */
export const paginationItemForIconAlignment = generateIdentifier(
  "paginationItemForIconAlignment"
);
