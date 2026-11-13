import { generateIdentifier } from "@vanilla-extract/css";

/**
 * Prevents `Link` from [inheriting styles from parent](../Link/Link.css.ts).
 */
export const noInlineLink = generateIdentifier("noInlineLink");

/**
 * Special styles for `<PaginationItem as={`Link`} />`
 */
export const linkForPagination = generateIdentifier("linkForPagination");
