import { fileHeader } from "style-dictionary/utils";

/**
 * Custom formatter that generates CSS variables scoped to a class selector
 * instead of :root selector. This allows consumers to target specific themes
 * using CSS class selectors.
 *
 * Example output:
 * .eds-low-density-theme {
 *   --action-area-5xl: 3rem;
 *   --color-background-default: #101014;
 * }
 */
const cssScopedVariables = async ({ dictionary, file, options = {} }) => {
  const { selector = ".eds-theme" } = options;
  const header = await fileHeader({ file });

  // Format tokens as CSS custom properties
  const variables = dictionary.allTokens
    .map(token => {
      const value = token.$value || token.value;
      const comment = token.comment ? ` /** ${token.comment} */` : "";
      return `  --${token.name}: ${value};${comment}`;
    })
    .join("\n");

  return header + `${selector} {\n` + variables + `\n}\n`;
};

export default cssScopedVariables;
