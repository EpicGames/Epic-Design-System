# Epic Design System

The web component libraries of the Epic Design System.

This repository is a snapshot of the EDS v3 web packages, cut from the EDS v3.9.0
release. It carries the source, tests and build pipeline for three packages:

| Package | Description |
| --- | --- |
| [`@epicgames/eds-react`](./packages/eds-react) | React component library |
| [`@epicgames/eds-tokens`](./packages/eds-tokens) | Design tokens, emitted as JS, CSS, Sass and JSON |
| [`@epicgames/eds-icons`](./packages/eds-icons) | SVG icon library backing `@epicgames/eds-react` |

## Status

The Epic Design System web packages, `@epicgames/eds-react`, `@epicgames/eds-tokens` and `@epicgames/eds-icons`, are published to the public npm registry. This repository carries their source, cut from the Epic Design System v3.9.0 release. Epic Games develops the design system outside this repository and may update it here with new releases, with no commitment to a schedule. Component APIs, tokens and icons may change between releases.

## Installing

All three packages are published to the public npm registry under the MIT license.
For the component library:

```sh
npm install @epicgames/eds-react
```

`@epicgames/eds-react` expects `react`, `react-dom` and `react-is` (18 or 19) as peer
dependencies. Tokens and icons are built into the package; icons are exported from
`@epicgames/eds-react/icons/*`. Install `@epicgames/eds-tokens` or `@epicgames/eds-icons` only to
use the tokens or SVGs on their own.

## Using the packages

`@epicgames/eds-react` ships as ESM with TypeScript types. Components are styled with
[Vanilla Extract](https://vanilla-extract.style/), so the theme is a set of CSS custom
properties: apply a density theme class from `@epicgames/eds-react` to a root element and the
component styles resolve against it.

See each package's README for its own exports and usage.

## Building from source

Requires Node 24+ and pnpm 12.

```sh
pnpm install
pnpm build
```

`pnpm build` runs the packages in dependency order — tokens, then icons, then the
component library, which consumes the generated token output. To run the test suite:

```sh
pnpm test
```

To use a local build instead of the published packages, consume the built output
with a workspace dependency, `pnpm pack`, or your package manager's file protocol.

## Fonts

No fonts are bundled, and installing the packages installs none. The tokens name two
families — `Inter` and `Recursive Mono` — and expect them to be available to the
browser. Both are licensed under the SIL Open Font License, so host them any way you
like, as long as the family names match. The sources below have the same font files the
design system is built with.

**Inter** 3.19 is on npm as [`inter-ui`](https://www.npmjs.com/package/inter-ui) 3.19.3,
which registers the family as `Inter`. Keep it on that version: 4.x ships Inter 4, which
has different glyph widths.

```sh
npm install --save-exact inter-ui@3.19.3
```

```js
import "inter-ui/inter.css";
```

**Recursive Mono**: take `RecursiveMonoLnrSt-Regular.woff2` and
`RecursiveMonoLnrSt-Bold.woff2` from the `Recursive_Web/woff2_static` folder of the
[Recursive 1.085 release](https://github.com/arrowtype/recursive/releases/tag/v1.085),
put them in a `fonts` folder next to your global CSS file and declare the family in that
file:

```css
@font-face {
  font-family: "Recursive Mono";
  font-weight: 400;
  font-display: swap;
  src: url("./fonts/RecursiveMonoLnrSt-Regular.woff2") format("woff2");
}

@font-face {
  font-family: "Recursive Mono";
  font-weight: 700;
  font-display: swap;
  src: url("./fonts/RecursiveMonoLnrSt-Bold.woff2") format("woff2");
}
```

The relative URLs let your bundler pick the files up. If you serve the files yourself,
use the URL they are served at.

Recursive is also on npm as
[`@fontsource-variable/recursive`](https://www.npmjs.com/package/@fontsource-variable/recursive).
Use it only if your code text stays within ASCII and Latin-1: its files leave out arrows,
math symbols, Greek and box-drawing characters, which then render in another font and
break the character grid. The font is proportional until its `MONO` axis is set, so it
needs two rules:

```sh
npm install --save-exact @fontsource-variable/recursive
```

```css
@font-face {
  font-family: "Recursive Mono";
  font-weight: 300 1000;
  font-display: swap;
  src: url("@fontsource-variable/recursive/files/recursive-latin-mono-normal.woff2")
    format("woff2");
}

:root,
code,
pre,
kbd,
samp {
  font-variation-settings: "MONO" 1;
}
```

Any other element that shows code and sets the `font` shorthand, and any form control,
needs that `font-variation-settings` line as well. With Next.js on webpack, start the URL
with `~`.

Without the fonts nothing breaks, but text falls back: body text to the browser's
sans-serif font, code to its default font.

## Contributing

Pull requests are not accepted. The design system is developed outside this repository, alongside a Figma component library, so a change made here has nowhere upstream to go.

## License

The Epic Design System is released under the [MIT License](./LICENSE). See [NOTICE](./NOTICE) for attribution and [TRADEMARKS.md](./TRADEMARKS.md) for use of the Epic Games and Epic Design System names and logos.

## Community and support

GitHub Issues are disabled on this repository. Epic Games does not provide support for it.

See [SECURITY.md](./SECURITY.md) for responsible disclosure of security related issues.
