import { Leaf, serializeWithDocs, tokenDescription } from "./withDocs.js";

const tsTypes = ({ dictionary, options = {} }) => {
  const { moduleName = `tokens` } = options;
  function treeWalker(obj) {
    let type = Object.create(null);
    let has = Object.prototype.hasOwnProperty.bind(obj);
    if (has("$value")) {
      // Tokens are typed as plain strings; the token's description becomes
      // the property's JSDoc so editors show it on hover.
      type = new Leaf({ raw: "string", description: tokenDescription(obj) });
    } else {
      for (var k in obj)
        if (has(k)) {
          switch (typeof obj[k]) {
            case "object":
              type[k] = treeWalker(obj[k]);
          }
        }
    }
    return type;
  }

  const output = `
declare const ${moduleName}: ${serializeWithDocs(treeWalker(dictionary.tokens))}

export type Tokens = typeof ${moduleName};
export { ${moduleName} };
export default ${moduleName};`;

  return output + "\n";
};

export default tsTypes;
