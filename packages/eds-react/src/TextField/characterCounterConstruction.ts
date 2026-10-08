import { cx } from "classix";
import { textConstruction } from "../Text/textConstruction";
import {
  characterCounter,
  disabled as disabledClass,
  divider,
  excessCharacters,
} from "./CharacterCounter.css";

export type CharacterCounterRootVariants = {
  /** @default false */
  disabled?: boolean;
  /** Set when the value is over the character limit. @default false */
  exceeded?: boolean;
};

/** `CharacterCounter`'s own classes, without `Text`'s. */
export const characterCounterOwnClasses = {
  root: ({
    disabled = false,
    exceeded = false,
  }: CharacterCounterRootVariants = {}) =>
    cx(
      characterCounter,
      disabled ? disabledClass : exceeded && excessCharacters
    ),
  divider,
};

/** @internal */
export const characterCounterConstruction = {
  root: (variants: CharacterCounterRootVariants = {}) =>
    cx(
      textConstruction.root({ variant: "uiSM", color: "secondary" }),
      characterCounterOwnClasses.root(variants)
    ),
  /** The `/` between the current count and the limit, when showing both. */
  divider,
};
