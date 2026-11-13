# @epicgames/eds-icons

The SVG icon library that backs `@epicgames/eds-react`.

## Contents

- `assets/<kebab-name>.svg`: one file per icon, normalized to `viewBox="0 0 24 24"`
  and drawn with `fill="currentColor"` so an icon takes the colour of its surroundings.
- `assets/metadata.json`: `{ name, filename }[]`, pairing each icon's display name with
  its on-disk file.

`metadata.json` is the join between this package and the React components: `@epicgames/eds-react`
generates one `<Name>Icon` component per entry, so the display name, not the filename,
determines the exported component name.

## Usage

The published package flattens `assets/` to its root:

```ts
import checkUrl from "@epicgames/eds-icons/check.svg";
```

Most consumers should use the React components instead, which handle sizing and colour:

```tsx
import { CheckIcon } from "@epicgames/eds-react/icons";
```

## Adding an icon

Drop the SVG into `assets/` using a kebab-cased filename, then add its
`{ name, filename }` entry to `metadata.json` in alphabetical order. Match the existing
assets: a `0 0 24 24` viewBox, `currentColor` fills, and no hard-coded width or height.

The React components in `@epicgames/eds-react/icons` are generated from `metadata.json` by a
pipeline that is not part of this repository, so a new asset will not have a component
until that pipeline is run in a later snapshot.

The icons themselves are exported from Epic's Figma library. `scripts/export-figma-icons.js`
is that exporter, included for reference: it reads Epic's internal Figma file and needs a
token with access to it, so it cannot be run outside Epic.

Some third-party marks are deliberately absent from this repository for trademark
reasons; the icon set here is not identical to the one used internally at Epic.
