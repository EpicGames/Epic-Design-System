import tokensLd from "@epicgames/eds-tokens/low-density/tokens";
import tokensHd from "@epicgames/eds-tokens/high-density/tokens";

/*
 * ⚠️ These are for the exceptional cases where we need a value from the tokens. Always favour using the themeVars.
 *
 * This is a `.css.ts` file, so it is processed on build-time and only exposes the cherry-picked values.
 * This way, we can keep `@epicgames/eds-tokens` as a devDependency and avoid it being included in the user's bundle.
 *
 * Be mindful of what you export here, as it can bloat the user bundle size.
 * */

export const borderWidth_1 = tokensLd.size.borderWidth[1];

export const dimension_px_4 = tokensLd.size.dimension.px[4];
export const dimension_px_6 = tokensLd.size.dimension.px[6];
export const dimension_px_16 = tokensLd.size.dimension.px[16];

export const control_boundingBox_area_square_md_ld =
  tokensLd.control.boundingBox.area.square.md;
export const control_boundingBox_area_square_md_hd =
  tokensHd.control.boundingBox.area.square.md;

export const selection_PaddingTopBottom_Child_ld =
  tokensLd.selection.paddingTopBottom.child;
export const selection_PaddingTopBottom_Child_hd =
  tokensHd.selection.paddingTopBottom.child;

export const selection_area_child_ld = tokensLd.selection.area.child;
export const selection_area_child_hd = tokensHd.selection.area.child;

export const input_gap_vertical_ld = tokensLd.input.gap.vertical;
export const input_gap_vertical_hd = tokensHd.input.gap.vertical;
