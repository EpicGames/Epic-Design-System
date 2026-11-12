import {
  alertInlineClasses as root,
  contentContainer,
  titleContainer,
  title,
  messageContainer,
  message,
  icon,
  linkContainer,
  link,
  buttonContainer,
} from "./AlertInline.css";

export interface AlertInlineClasses {
  /**
   * The `alertInlineClasses` recipe's own base class only. The class
   * `AlertInline` actually applies also carries the `status`/`emphasis`
   * variant classes and the compound-variant class that sets border and
   * background colour for that combination, none of which a single class
   * name can express. Use `alertInlineConstruction.root()` for the complete
   * value.
   */
  root: string;
  /** Every `status` key, in declaration order. */
  status: Record<"informational" | "success" | "warning" | "critical", string>;
  /** Every `emphasis` key, in declaration order. */
  emphasis: Record<"low" | "high", string>;
  /** The status icon's own class. Compose with `Icon`'s root class for the complete value; see `alertInlineConstruction.icon`. */
  icon: string;
  /** The column holding the title, message, and links. */
  contentContainer: string;
  /** The row wrapping the title. */
  titleContainer: string;
  /** The title's own class. Compose with `Text`'s root class for the complete value; see `alertInlineConstruction.title`. */
  title: string;
  /** The row wrapping the message. */
  messageContainer: string;
  /** The message's own class. Compose with `Text`'s root class for the complete value; see `alertInlineConstruction.message`. */
  message: string;
  /** The row wrapping the links. */
  linkContainer: string;
  /** `AlertInline`'s own class for a consumer-supplied `Link` element — not the complete value; see `alertInlineConstruction.link`. */
  link: string;
  /** The wrapper around the dismiss button. */
  buttonContainer: string;
}

/**
 * Single class names for targeting `AlertInline` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className` —
 * including the classes `AlertInline` composes from `Text`, `Icon`, and
 * `XButton` — use `alertInlineConstruction` instead.
 */
export const alertInlineClasses: AlertInlineClasses = {
  root: root.classNames.base,
  status: {
    informational: root.classNames.variants.status.informational,
    success: root.classNames.variants.status.success,
    warning: root.classNames.variants.status.warning,
    critical: root.classNames.variants.status.critical,
  },
  emphasis: {
    low: root.classNames.variants.emphasis.low,
    high: root.classNames.variants.emphasis.high,
  },
  icon,
  contentContainer,
  titleContainer,
  title,
  messageContainer,
  message,
  linkContainer,
  link,
  buttonContainer,
};
