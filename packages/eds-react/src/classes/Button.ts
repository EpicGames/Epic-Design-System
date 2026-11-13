import { baseButtonConstruction as baseButtonConstructionValue } from "../base/Button/baseButtonConstruction";
import type { ButtonRootVariants } from "../Button/buttonConstruction";

export {
  buttonConstruction,
  type ButtonConstruction,
  type ButtonRootVariants,
  type ButtonSize,
  type IconPosition as ButtonIconPosition,
  type Variant as ButtonVariant,
} from "../Button/buttonConstruction";

/** Public contract for Button's reusable base class layer. */
export interface BaseButtonConstruction {
  /** Complete root class string for supported base states. */
  root: (variants?: Omit<ButtonRootVariants, "variant">) => string;
  /** The `<span>` wrapping the button's text. */
  label: string;
  /** The icon element. */
  icon: string;
  /** The loading indicator rendered by the base layer. */
  loadingIndicator: string;
}

export const baseButtonConstruction: BaseButtonConstruction =
  baseButtonConstructionValue;

export { buttonClasses, type ButtonClasses } from "../Button/buttonClasses.css";
