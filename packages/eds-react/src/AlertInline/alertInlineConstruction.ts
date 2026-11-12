import { cx } from "classix";
// `AlertInline`'s own stylesheet must be imported first, because `index.ts`'s
// `unstable_alertInlineClassNames` pulls it ahead of everything else on the
// React path. `link` is merged onto a consumer-supplied `Link` element, so if
// this sheet were emitted later its `text-decoration`, `line-height`, and
// hover colour would beat `Link`'s at equal specificity — giving a contract
// consumer a link the React component never renders.
// eslint-disable-next-line import/order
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
  type StatusVariants,
  type EmphasisVariants,
} from "./AlertInline.css";
// `Icon` before `Text`: `Icon.css` pulls the whole Text chain plus `Link.css`,
// which is the order the React entry produces.
import { iconConstruction } from "../Icon/iconConstruction";
import { textConstruction } from "../Text/textConstruction";

export type { StatusVariants, EmphasisVariants };

export type AlertInlineRootVariants = {
  /** @default "informational" */
  status?: StatusVariants;
  /** @default "low" */
  emphasis?: EmphasisVariants;
};

/**
 * `AlertInline`'s own classes, without those of `Text` and `Icon`.
 * `AlertInline.tsx` applies these rather than the construction's slots,
 * because each of those layers adds its own class at render time and would
 * double it.
 */
export const alertInlineOwnClasses = {
  root: ({
    status = "informational",
    emphasis = "low",
  }: AlertInlineRootVariants = {}) => root({ status, emphasis }),
  contentContainer,
  titleContainer,
  title,
  messageContainer,
  message,
  icon,
  linkContainer,
  link,
  buttonContainer,
};

export interface AlertInlineConstruction {
  /** Complete class string for the root element, resolving the `status` × `emphasis` compound variant that sets border and background colour. */
  root: (variants?: AlertInlineRootVariants) => string;
  /** The status icon. Composes `Icon`'s root class; see `vars` for its size. */
  icon: string;
  /** The column holding the title, message, and links. */
  contentContainer: string;
  /** The row wrapping the title. Rendered only when `title` is given. */
  titleContainer: string;
  /** Complete class string for the title element, composing `Text`'s `uiLGBold` variant. */
  title: string;
  /** The row wrapping the message. */
  messageContainer: string;
  /** Complete class string for the message element, composing `Text`'s `uiMD` variant. */
  message: string;
  /** The row wrapping the links. Rendered only when at least one link is given. */
  linkContainer: string;
  /**
   * `AlertInline`'s own class for a consumer-supplied `Link` element — not the
   * complete value. See the `links` bullet under "DOM requirements".
   */
  link: string;
  /** The wrapper around the dismiss button. Rendered only when `isDismissable`. */
  buttonContainer: string;
  /**
   * The inline CSS custom property `Icon`'s construction reads for the status
   * icon's size, as a `var(--name)` reference. `AlertInline` assigns it the
   * `feedback.icon.xl` theme token for every status. Values are the
   * consumer's to assign — the contract exports the name only.
   */
  vars: { iconSize: typeof iconConstruction.vars.size };
}

/**
 * Callable slots return multi-class strings — apply them to `className`,
 * never use them as CSS selectors. Use `alertInlineClasses` for
 * selector-safe single class names.
 *
 * ## DOM requirements
 *
 * - `icon`, `title`, and `message` must be real descendants of the root:
 *   their colour comes from descendant selectors keyed on the root's own
 *   `status`/`emphasis` classes, which `root()` already resolves — none of
 *   these three slots takes a variant argument of its own.
 * - Render order is `icon`, then `contentContainer` (holding, in order,
 *   `titleContainer` when a title is given, `messageContainer`, and
 *   `linkContainer` when at least one link is given), then `buttonContainer`
 *   when dismissable. The root lays these out as a flex row.
 * - The rendered status icon depends on `status`: `informational` →
 *   `InfoCircleFilledIcon`, `success` → `CheckCircleFilledIcon`, `warning` →
 *   `ExclamationCircleFilledIcon`, `critical` → `XMarkCircleFilledIcon`. Each
 *   is `Icon` under the hood, which is why `icon` composes
 *   `iconConstruction.root()`.
 * - `AlertInline` renders `XButton` for the dismiss button — see
 *   `@epicgames/eds-react/classes/XButton`. It passes `size="md"` and `inverse` equal to
 *   `emphasis === "high"`, with no additional class layered on top, so
 *   `xButtonConstruction.root({ size: "md", inverse })` alone is the complete
 *   value; `buttonContainer` above is only the wrapper around it.
 * - A `links` element is supplied by the consumer, not rendered by
 *   `AlertInline` itself — see `@epicgames/eds-react/classes/Link`. `AlertInline` sets
 *   `size="sm"` as a prop on the consumer's element (not as a class) and
 *   merges `link` into its `className`; `variant` and `visitedLinkColor`
 *   stay whatever the consumer's own `Link` props already resolve to. The
 *   complete value on the rendered anchor is
 *   `linkConstruction.root({ size: "sm", variant, visitedLinkColor })`
 *   composed with `link`.
 *
 * ## ARIA
 *
 * - `role="alert"` when `status` is `"warning"` or `"critical"`, `role="status"`
 *   otherwise. Neither has a class equivalent — the consumer sets it directly.
 *
 * ## Runtime-set attributes
 *
 * None beyond `role`, documented above.
 *
 * ## Inline CSS custom properties
 *
 * See `vars`.
 */
export const alertInlineConstruction: AlertInlineConstruction = {
  root: variants => alertInlineOwnClasses.root(variants),
  icon: cx(iconConstruction.root(), alertInlineOwnClasses.icon),
  contentContainer: alertInlineOwnClasses.contentContainer,
  titleContainer: alertInlineOwnClasses.titleContainer,
  title: cx(
    textConstruction.root({ variant: "uiLGBold" }),
    alertInlineOwnClasses.title
  ),
  messageContainer: alertInlineOwnClasses.messageContainer,
  message: cx(
    textConstruction.root({ variant: "uiMD" }),
    alertInlineOwnClasses.message
  ),
  linkContainer: alertInlineOwnClasses.linkContainer,
  link: alertInlineOwnClasses.link,
  buttonContainer: alertInlineOwnClasses.buttonContainer,
  vars: { iconSize: iconConstruction.vars.size },
};
