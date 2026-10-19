# Epic Design System

The web component libraries of the Epic Design System.

This repository is a snapshot of the EDS v3 web packages, cut from the `@eds/react`
v3.9.0 release. It carries the source, tests and build pipeline for three packages:

| Package | Description |
| --- | --- |
| [`@eds/react`](./packages/eds-react) | React component library |
| [`@epic-tokens/eds`](./packages/eds-tokens) | Design tokens, emitted as JS, CSS, Sass and JSON |
| [`@epic-tokens/eds-icons`](./packages/eds-icons) | SVG icon library backing `@eds/react` |

## Building from source

Requires Node 24+ and pnpm 11.

```sh
pnpm install
pnpm build
```

`pnpm build` runs the packages in dependency order — tokens, then icons, then the
component library, which consumes the generated token output. To run the test suite:

```sh
pnpm test
```

## Using the packages

All three packages will be published to the public npm registry under the MIT
license. Once released, install the packages you need with npm, pnpm or Yarn;
building EDS from source will be optional.

Until then, or to build locally, follow the steps above and consume the built
output — with a workspace dependency, `pnpm pack`, or your package manager's
file protocol.

`@eds/react` ships as ESM with TypeScript types, and expects `react` and `react-dom`
as peer dependencies. Components are styled with [Vanilla Extract](https://vanilla-extract.style/),
so the theme is a set of CSS custom properties: apply a density theme class from
`@eds/react` to a root element and the component styles resolve against it.

See each package's README for its own exports and usage.

## Fonts

No fonts are bundled. The tokens name two families — `Inter` and `Recursive Mono` —
and expect them to be available to the browser, so self-host them or load them from a
font service. Both are licensed under the SIL Open Font License.

Nothing breaks without them; text falls back to the next family in the stack.

## Contributing

Pull requests are not accepted. This repository is a snapshot of a design system
developed elsewhere, alongside a Figma component library, so a change made here has
nowhere upstream to go.

Bug reports and questions are welcome in
[GitHub Issues](https://github.com/EpicGames/Epic-Design-System/issues).

## License

[MIT](./LICENSE)
