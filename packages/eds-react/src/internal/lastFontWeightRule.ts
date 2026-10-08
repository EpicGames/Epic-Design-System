/**
 * The last single-class `font-weight` rule, across `document.styleSheets`,
 * whose selector is one of `classNames` — the rule that wins on an element
 * carrying all of them. Test-only.
 *
 * Reads the stylesheets directly instead of `getComputedStyle`: the shared test
 * helpers load `Link.css.ts`, whose `:where(...)` global selector jsdom
 * mishandles, making every rendered `Text` read back as `font-weight: inherit`.
 */
export const lastFontWeightRule = (classNames: string[]) => {
  let winner: { className: string; value: string } | null = null;
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules)) {
      const styleRule = rule as CSSStyleRule;
      const value = styleRule.style?.getPropertyValue("font-weight");
      if (!value) continue;
      const className = classNames.find(
        name => styleRule.selectorText === `.${name}`
      );
      if (className) winner = { className, value };
    }
  }
  return winner;
};
