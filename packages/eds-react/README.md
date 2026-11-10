# @epicgames/eds-react

React components for the web library of the Epic Design System.

## Usage

```tsx
import { Button, lowDensityThemeClass } from "@epicgames/eds-react";

const App = () => (
  <div className={lowDensityThemeClass}>
    <Button>Continue</Button>
  </div>
);
```

Components are styled with [Vanilla Extract](https://vanilla-extract.style/) and read
their values from CSS custom properties. A density theme class —
`lowDensityThemeClass` or `highDensityThemeClass` — assigns those properties, so one
must be applied to an ancestor of any EDS component. Switching the class switches the
density for everything beneath it.

`themeVars` exposes the same contract for styling your own components against EDS
values:

```ts
import { style } from "@vanilla-extract/css";
import { themeVars } from "@epicgames/eds-react";

export const panel = style({
  background: themeVars.color.background.primary,
  padding: themeVars.size.dimension[4],
});
```

`react` and `react-dom` are peer dependencies.

## Imports

The package can be imported from the root or by subpath:

```ts
import { Button } from "@epicgames/eds-react";
import { Button } from "@epicgames/eds-react/Button";
import { CheckIcon } from "@epicgames/eds-react/icons";
```

Subpath imports let a bundler drop the rest of the library. The `exports` field maps
subpaths to built output and deliberately does not expose internal directories, so the
public surface is exactly what is documented here.

