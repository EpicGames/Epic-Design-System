import { fileHeader } from "style-dictionary/utils";
import { jsonToNestedValue, serializeWithDocs } from "./withDocs.js";

const jsObjectEsm = async ({ dictionary, file, options = {} }) => {
  const { prefix } = options;
  const tokens = prefix ? { [prefix]: dictionary.tokens } : dictionary.tokens;

  const header = await fileHeader({ file });
  const output =
    header +
    `const tokens = \n${serializeWithDocs(jsonToNestedValue(tokens))}\nexport default tokens;\nexport { tokens };\n`;
  return output;
};

export default jsObjectEsm;
