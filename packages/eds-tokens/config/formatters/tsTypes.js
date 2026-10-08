const tsTypes = ({ dictionary, options = {} }) => {
  const { moduleName = `tokens` } = options;
  function treeWalker(obj) {
    let type = Object.create(null);
    let has = Object.prototype.hasOwnProperty.bind(obj);
    if (has("$value")) {
      type = "DesignToken";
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
declare const ${moduleName}: ${JSON.stringify(
    treeWalker(dictionary.tokens),
    null,
    2
  )}

export type Tokens = typeof ${moduleName};
export { ${moduleName} };
export default ${moduleName};`;

  // JSON stringify will quote strings, because this is a type we need
  // it unquoted.
  return output.replace(/"DesignToken"/g, "string") + "\n";
};

export default tsTypes;
