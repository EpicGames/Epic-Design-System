import * as headingModule from "./heading.css";
import * as paragraphModule from "./paragraph.css";
import * as uiModule from "./ui.css";
import * as eyebrowModule from "./eyebrow.css";
import * as listModule from "./list.css";
import { codeBlock, codeBlockRamp } from "./code-block.css";
import { codeInline, codeInlineRamp } from "./code-inline.css";

// Every remaining export of a family module becomes a public `variant` key, so
// each module's ramp map is peeled off here rather than spread.
const { headingRamps, ...headingVariants } = headingModule;
const { paragraphRamps, ...paragraphVariants } = paragraphModule;
const { uiRamps, ...uiVariants } = uiModule;
const { eyebrowRamps, ...eyebrowVariants } = eyebrowModule;
const { listRamps, ...listVariants } = listModule;

export const textVariants = {
  ...headingVariants,
  ...paragraphVariants,
  ...uiVariants,
  ...eyebrowVariants,
  ...listVariants,
  "code-block": codeBlock,
  "code-inline": codeInline,
};

/**
 * The single, selector-safe class each variant contributes, keyed exactly like
 * `textVariants`. `textClasses.variant` publishes these: the recipe's own
 * variant class names cannot be used, because the build strips the rule-less
 * composition wrapper the recipe puts around a class-string variant.
 */
export const textVariantRamps: Record<keyof typeof textVariants, string> = {
  ...headingRamps,
  ...paragraphRamps,
  ...uiRamps,
  ...eyebrowRamps,
  ...listRamps,
  "code-block": codeBlockRamp,
  "code-inline": codeInlineRamp,
};
