import { fileHeader } from "style-dictionary/utils";

const jsonToNestedValue = token => {
  if (!token || typeof token !== "object") return token;
  if ("value" in token || "$value" in token) return token.value || token.$value;
  const nextObj = {};
  for (const [prop, value] of Object.entries(token)) {
    nextObj[prop] = jsonToNestedValue(value);
  }
  return nextObj;
};

const jsObject = async ({ dictionary, file, options = {} }) => {
  const { prefix } = options;
  const tokens = prefix ? { [prefix]: dictionary.tokens } : dictionary.tokens;

  const header = await fileHeader({ file });
  const output =
    header +
    `const tokens = \n${JSON.stringify(
      jsonToNestedValue(tokens),
      null,
      2
    )}\nmodule.exports = tokens;\n`;
  return output;
};

export default jsObject;
