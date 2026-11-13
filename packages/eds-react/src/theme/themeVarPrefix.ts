/**
 * Prefix of every theme token CSS custom property (`--eds3-color-…`).
 *
 * Scoped to the major only, so the names are identical across every 3.x
 * release and two majors on one page never share a variable. Class names
 * stay release-hashed (see `rollup.config.js`).
 *
 * shortcut: hard-coded major, `themeVarPrefix.spec.ts` fails when it drifts
 * from `package.json`; update it on a major bump.
 */
export const themeVarPrefix = "eds3";
