import * as ts from "typescript";

/**
 * Statically evaluate a top-level `const <nodeName> = <literal>` declaration
 * into a plain JS value WITHOUT executing code. Only data nodes are allowed —
 * object/array literals and string/number/boolean/null. Any executable
 * construct (call, identifier reference, template literal, function) throws.
 *
 * This replaces `eval()`/`node:vm`: a hostile expression in the extracted
 * source is rejected as an unsupported AST node rather than executed.
 *
 * @param {string} source
 * @param {string} nodeName
 * @returns {unknown | null} the value, or null if the declaration is absent
 */
export const evaluateDeclaration = (source, nodeName) => {
  const sourceFile = ts.createSourceFile("", source, ts.ScriptTarget.Latest);

  let initializer = null;
  ts.forEachChild(sourceFile, node => {
    if (initializer || !ts.isVariableStatement(node)) return;
    for (const decl of node.declarationList.declarations) {
      if (decl.name.getText(sourceFile) === nodeName && decl.initializer) {
        initializer = decl.initializer;
      }
    }
  });

  if (!initializer) return null;
  return literalToValue(initializer, sourceFile);
};

/**
 * @param {ts.Expression} node
 * @param {ts.SourceFile} sf
 */
const literalToValue = (node, sf) => {
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isNumericLiteral(node)) return Number(node.text);

  // -1, -0.5, …
  if (
    ts.isPrefixUnaryExpression(node) &&
    node.operator === ts.SyntaxKind.MinusToken &&
    ts.isNumericLiteral(node.operand)
  ) {
    return -Number(node.operand.text);
  }

  if (node.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (node.kind === ts.SyntaxKind.NullKeyword) return null;

  if (ts.isArrayLiteralExpression(node)) {
    return node.elements.map(el => literalToValue(el, sf));
  }

  if (ts.isObjectLiteralExpression(node)) {
    /** @type {Record<string, unknown>} */
    const obj = {};
    for (const prop of node.properties) {
      if (!ts.isPropertyAssignment(prop)) {
        throw new Error(
          `Unsupported property kind in declaration: ${ts.SyntaxKind[prop.kind]}`
        );
      }
      obj[propertyKey(prop.name)] = literalToValue(prop.initializer, sf);
    }
    return obj;
  }

  throw new Error(
    `Unsupported non-literal node in declaration: ${ts.SyntaxKind[node.kind]}`
  );
};

/**
 * @param {ts.PropertyName} name
 */
const propertyKey = name => {
  if (ts.isIdentifier(name) || ts.isStringLiteralLike(name)) return name.text;
  if (ts.isNumericLiteral(name)) return name.text;
  throw new Error(`Unsupported property key kind: ${ts.SyntaxKind[name.kind]}`);
};
