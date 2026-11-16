import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { createVar, style } from "@vanilla-extract/css";
import { themeVars } from "../theme";

export const iconSizeVar = createVar();

export const iconIllustrationClasses = recipe({
  base: {
    display: "inline-block",
    position: "relative",
    width: iconSizeVar,
    height: iconSizeVar,
  },
  variants: {
    glow: {
      true: {},
      false: {},
    },
    size: {
      sm: {
        vars: {
          [iconSizeVar]: themeVars.size.dimension[64],
        },
      },
      md: {
        vars: {
          [iconSizeVar]: themeVars.size.dimension[80],
        },
      },
      lg: {
        vars: {
          [iconSizeVar]: themeVars.size.dimension[96],
        },
      },
    },
  },
});

export const svgStyle = style({
  position: "absolute",
  // Margins are 1/4 of the size on each side
  insetInlineStart: "-25%",
  insetBlockStart: "-25%",
  height: "150%",
  width: "150%",
});

export const glowLayer = style({
  opacity: 0,
  transition: "opacity 400ms linear",

  selectors: {
    [`${iconIllustrationClasses.classNames.variants.glow.true} &`]: {
      opacity: 1,
    },
  },
});

export type Variants = NonNullable<
  RecipeVariants<typeof iconIllustrationClasses>
>;
