import path from "node:path";

/**
 * Rollup plugin to fix CSS import paths on Windows.
 *
 * This plugin addresses a Windows-specific issue where vanilla-extract generates
 * incorrect relative import paths for CSS files. It dynamically calculates the
 * correct relative paths based on the actual file locations in the bundle.
 * https://github.com/vanilla-extract-css/vanilla-extract/pull/1573
 *
 * @param {Object} options - Plugin options
 * @param {boolean} options.windowsOnly - Only apply fix on Windows (default: true)
 * @returns {Object} Rollup plugin
 */
const createFixCssImports = ({ windowsOnly = true } = {}) => {
  const fixImports = (bundle, hookName) => {
    // Only apply fix on Windows if windowsOnly is true
    if (windowsOnly && process.platform !== "win32") return;
    console.log(`fix-css-imports: Processing bundle in ${hookName}...`);

    // Bundle keys in POSIX form, so lookups work whatever separator rollup
    // emitted on this platform.
    const bundleFilePaths = new Set(
      Object.keys(bundle).map(bundleFile =>
        bundleFile.replaceAll(path.sep, path.posix.sep)
      )
    );

    // Fix CSS import paths in generated JS files
    Object.keys(bundle).forEach(fileName => {
      const chunk = bundle[fileName];
      if (chunk.type === "chunk" && fileName.endsWith(".js")) {
        // Get the directory of the current JS file and normalize to POSIX format
        const jsFileDir = path
          .dirname(fileName)
          .replaceAll(path.sep, path.posix.sep);

        // Fix CSS import paths by checking if the imported CSS file actually exists in the bundle
        chunk.code = chunk.code.replace(
          /import\s+['"](\.[^'"]+\.css)['"]/g,
          (match, importPath) => {
            // The Windows bug is that vanilla-extract writes these specifiers
            // relative to the bundle root rather than to the importing chunk —
            // `next/Stack/Stack.styles.js` asks for `./next/Stack/Stack.styles.css`.
            // So read the specifier as a bundle key, then re-anchor it to the
            // chunk. Resolving it against the chunk's own directory instead
            // yields a path that is not in the bundle at all.
            const bundleKey = path.posix
              .normalize(importPath)
              .replace(/^\.\//, "");
            // Leave anything that is not a bundled file alone. Falling back to
            // a basename search would be ambiguous, because `next/` mirrors the
            // v3 tree: both hold a `Stack.styles.css`, and picking the v3 copy
            // leaves the EVO component rendering classes no stylesheet defines.
            if (!bundleFilePaths.has(bundleKey)) return match;

            // Calculate correct relative path from JS file to CSS file
            const relativePath = path.posix.relative(jsFileDir, bundleKey);
            const correctedPath = relativePath.startsWith(".")
              ? relativePath
              : "./" + relativePath;
            return `import '${correctedPath}'`;
          }
        );
      }
    });
  };

  return {
    name: "fix-css-imports",

    generateBundle(_options, bundle) {
      fixImports(bundle, "generateBundle");
    },

    writeBundle(_options, bundle) {
      fixImports(bundle, "writeBundle");
    },
  };
};

export default createFixCssImports;
