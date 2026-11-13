import { fileHeader } from "style-dictionary/utils";
import { jsonToNestedValue, serializeWithDocs } from "./withDocs.js";

const jsObject = async ({ dictionary, file, options = {} }) => {
  const { prefix } = options;
  const tokens = prefix ? { [prefix]: dictionary.tokens } : dictionary.tokens;

  const header = await fileHeader({ file });
  const output =
    header +
    `const tokens = \n${serializeWithDocs(jsonToNestedValue(tokens))}\nmodule.exports = tokens;\n`;
  return output;
};

export default jsObject;
