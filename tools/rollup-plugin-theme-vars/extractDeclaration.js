import * as ts from "typescript";

/**
 * Extracts a variable declaration from JS or TS source code.
 *
 * @param {string} source
 * @param {string} nodeName
 * @returns {string | null}
 */
export const extractDeclaration = (source, nodeName) => {
  const sourceFile = ts.createSourceFile("", source);
  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });

  let nodeString = null;

  ts.forEachChild(sourceFile, node => {
    if (ts.isVariableStatement(node)) {
      const declarations = node.declarationList.declarations.filter(
        ({ name }) => name.getText(sourceFile) === nodeName
      );

      if (declarations?.length) {
        const outputNode = node;
        outputNode.declarationList.declarations = declarations;

        // Omit the `export` keyword to ensure consistency.
        outputNode.modifiers = outputNode.modifiers?.filter(
          ({ kind }) => kind !== ts.SyntaxKind.ExportKeyword
        );

        nodeString = printer.printNode(
          ts.EmitHint.Unspecified,
          outputNode,
          sourceFile
        );
      }
    }
  });

  return nodeString;
};
