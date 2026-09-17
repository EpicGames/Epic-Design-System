import type { BaseNode, BaseTabbables } from "../types";
import {
  FOCUS_SCOPE_ATTRIBUTE,
  FOCUS_SCOPE_IGNORE_ATTRIBUTE,
  FOCUS_SCOPE_TABBABLE_ATTRIBUTE,
} from "../consts";

const selectors = [
  "button:enabled",
  "select:enabled",
  "textarea:enabled",
  "input:enabled",
  "a[href]",
  "[tabindex]",
];

export const getTabbables = <T extends BaseNode>(
  node: T,
  scope: BaseNode
): BaseTabbables => {
  let nodes = [...node.querySelectorAll<T>(selectors.join(","))];

  nodes = nodes.filter(node => {
    const inScope = node.closest(`[${FOCUS_SCOPE_ATTRIBUTE}]`) === scope;
    const notIgnored =
      node.hasAttribute(FOCUS_SCOPE_IGNORE_ATTRIBUTE) === false;
    const tabbable =
      node.hasAttribute(FOCUS_SCOPE_TABBABLE_ATTRIBUTE) || node.tabIndex >= 0;
    const visible = node.checkVisibility
      ? node.checkVisibility({ visibilityProperty: true })
      : true;

    return inScope && notIgnored && tabbable && visible;
  });

  nodes.forEach(node => node.setAttribute(FOCUS_SCOPE_TABBABLE_ATTRIBUTE, ""));

  return nodes;
};
