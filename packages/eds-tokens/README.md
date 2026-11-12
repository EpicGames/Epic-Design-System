# @epicgames/eds-tokens

The design tokens behind the Epic Design System, built with
[Style Dictionary](https://styledictionary.com/) from the JSON sources in `properties/`.

## Token layers

Tokens are authored in three layers, each referencing the one above it:

- **Primitive** — the raw palette and scales. Context-free: `color.blue.500`,
  `size.dimension.4`.
- **Semantic** — meaning assigned to primitives: `color.background.primary`,
  `color.foreground.danger`. This is the layer consumers should reach for.
- **Component** — values for a specific component's anatomy, referencing semantics.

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
variant declares the same properties under a class instead, so two densities — or EDS
and another design system — can coexist on one page without either capturing `:root`.

## Building

```sh
pnpm build
```

Writes to `dist/`. The build regenerates the whole directory, so output is never edited
by hand — change the JSON in `properties/` and rebuild.
