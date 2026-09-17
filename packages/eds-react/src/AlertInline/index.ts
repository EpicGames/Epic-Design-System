import { alertInlineClasses } from "./AlertInline.css";

/**
 * Map of the the internal classNames used for `AlertInline`.
 *
 * The structure of the this object should not change often, but its stability is not guaranteed.
 */
export const unstable_alertInlineClassNames = alertInlineClasses.classNames;

export * from "./AlertInline";
export { AlertInline as default } from "./AlertInline";
