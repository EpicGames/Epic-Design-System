# @epicgames/eds-tokens

The design tokens behind the Epic Design System, built with
[Style Dictionary](https://styledictionary.com/) from the JSON sources in `properties/`.

## Token layers

Tokens are authored in three layers, each referencing the one above it:

- **Primitive**: the raw palette and scales. Context-free: `color.blue.500`,
  `size.dimension.4`.
- **Semantic**: meaning assigned to primitives: `color.background.primary`,
  `color.foreground.danger`. This is the layer consumers should reach for.
- **Component**: values for a specific component's anatomy, referencing semantics.

Because each layer references the one above by name rather than by value, a palette
change propagates through semantics to components without any of them being edited.

## Density

The library builds two complete sets, `low-density` and `high-density`. They share the
primitive palette and differ in the dimension, spacing and typography scales, so the
same interface can be rendered compactly or comfortably without changing component
code. `@epicgames/eds-react` exposes each as a theme class.

## Consuming the output

Each density is emitted as JavaScript, ESM, TypeScript declarations, CSS custom
properties, Sass and nested JSON:

```ts
import tokens from "@epicgames/eds-tokens/low-density/tokens";
```

```css
@import "@epicgames/eds-tokens/low-density/tokens.css";
```

```scss
@use "@epicgames/eds-tokens/low-density/tokens.scss";
```

The plain `tokens.css` declares its custom properties on `:root`. The `tokens.scoped.css`
variant declares the same properties under a class instead, so two densities, or EDS
and another design system, can coexist on one page without either capturing `:root`.

## Token descriptions

A token's description is emitted as a JSDoc comment above that token in each density's
`tokens.js`, `tokens.mjs` and `tokens.d.ts`, so editors show it when you hover
`tokens.action.area["5xl"]` or `themeVars.action.area["5xl"]`. The CSS, Sass and JSON
outputs carry no descriptions, and a description never changes a token's value or type.

The build reads the first non-empty of a leaf's `$description`, `description` and
`comment` fields. Author it in the leaf's `comment` field in the source JSON under
`properties/`. The semantic files describe a size group on its first leaf only (for
example `action.area.5xl`), so only that leaf carries the JSDoc; copy a description onto
every leaf that should show it.

`@epicgames/eds-react` carries the descriptions onto `themeVars` through
`packages/eds-react/src/theme/tokenTypes.generated.ts`, a copy of the low-density token
types. The token build writes it, and it is gitignored, so it never needs committing and
is absent until tokens have been built, like `dist/`.

## Building

```sh
pnpm build
```

Writes to `dist/`. The build regenerates the whole directory, so output is never edited
by hand: change the JSON in `properties/` and rebuild.
