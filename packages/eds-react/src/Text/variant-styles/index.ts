import * as headingVariants from "./heading.css";
import * as paragraphVariants from "./paragraph.css";
import * as uiVariants from "./ui.css";
import * as eyebrowVariants from "./eyebrow.css";
import * as listVariants from "./list.css";
import { codeBlock } from "./code-block.css";
import { codeInline } from "./code-inline.css";

export const textVariants = {
  ...headingVariants,
  ...paragraphVariants,
  ...uiVariants,
  ...eyebrowVariants,
  ...listVariants,
  "code-block": codeBlock,
  "code-inline": codeInline,
};
