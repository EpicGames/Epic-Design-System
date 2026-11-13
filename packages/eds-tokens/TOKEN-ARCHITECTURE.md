# EDS Token Architecture

This document explains the token system in the Epic Design System: how tokens are structured, how they relate to each other, and how to use them correctly.

---

## Token Layers

The token system has **two distinct layers** that form a hierarchy:

```
Primitive Tokens (raw values)
  └── Semantic Tokens (contextual meaning)
        ├── high-density (compact UIs)
        └── low-density (spacious UIs)
```

### Layer 1: Primitive Tokens

Raw, context-free values. These define **what exists** but not **where to use it**.

| Category           | Path                        | Purpose                                              |
| ------------------ | --------------------------- | ---------------------------------------------------- |
| Color palette      | `color/palette.json`        | 12 hue families x 7 tones (100-700)                  |
| Neutral colors     | `color/neutral.json`        | Grayscale ramp (100-400)                             |
| Transparent colors | `color/transparent.json`    | Light/dark overlays at opacity steps                 |
| Gradients          | `color/gradient.json`       | 11 preset linear gradients                           |
| Material colors    | `color/material.json`       | Frosted glass backdrop colors                        |
| Material effects   | `effect/material.json`      | Blur values for glass surfaces                       |
| Dimensions         | `size/dimension.json`       | Spacing scale in rem (1-160) and px                  |
| Border radius      | `size/borderRadius.json`    | Radius scale (1-32, plus `full`)                     |
| Border width       | `size/borderWidth.eds.json` | `ui.sm` (1px), `ui.md` (2px), `focus` (2px)          |
| Font size          | `size/font.*.json`          | Size scales for eds, web, and tools                  |
| Line height        | `size/lineHeight.json`      | 100%-165%                                            |
| Letter spacing     | `size/letterSpacing.json`   | -0.035em to 0.1em                                    |
| Font family        | `font/family.json`          | `base` (Inter), `code` (Recursive Mono)              |
| Font weight        | `font/weight.json`          | regular (400), medium (500), bold (700), black (900) |
| Shadow             | `shadow.json`               | Multi-layer shadows by direction and size            |
| Animation          | `animation.json`            | Duration, easing curves, delay                       |
| Opacity            | `opacity.json`              | State opacities (disabled, loading, etc.)            |

### Layer 2: Semantic Tokens

Contextual tokens that reference primitives. These define **where and why** to use a value.

Located in `semantic/{density}/` where density is `high-density` or `low-density`.

| File                  | Controls                                               |
| --------------------- | ------------------------------------------------------ |
| `background.eds.json` | Surface, fill, accent, and status background colors    |
| `foreground.eds.json` | Text and icon colors                                   |
| `border.eds.json`     | Outline and separator colors                           |
| `typography.eds.json` | Font sizes, line heights, letter spacing per text role |
| `action.eds.json`     | Button sizing (area, padding, gap, radius, icons)      |
| `control.eds.json`    | Checkbox, radio, switch sizing                         |
| `input.eds.json`      | Text field, select field sizing                        |
| `feedback.eds.json`   | Alert, toast, tooltip, modal sizing                    |
| `navigation.eds.json` | Nav bar, tab sizing                                    |
| `selection.eds.json`  | Dropdown, menu sizing                                  |
| `status.eds.json`     | Badge, progress indicator sizing                       |
| `table.eds.json`      | Table cell, header sizing                              |
| `identity.eds.json`   | Avatar sizing and masks                                |

---

## Reference Syntax

Semantic tokens reference primitives using curly braces:

```json
{ "$value": "{color.palette.blue.400}" }
{ "$value": "{size.dimension.16}" }
{ "$value": "{size.borderRadius.6}" }
{ "$value": "{color.transparent.light.015}" }
```

This creates a dependency chain. Changing a primitive value cascades through all semantic tokens that reference it.

---

## Color System

### Palette Structure

12 hues, each with 7 tones from dark to light:

```
100  ████  Darkest  (used for `on*` primary foreground)
200  ████
300  ████
400  ████  Default  (the "base" of each hue)
500  ████           (used for hover states, secondary fills)
600  ████
700  ████  Lightest
```

The 400 tone is the canonical value for each hue. Interactive states shift along the scale (hover → 500, `onAccent` → 100).

### Semantic Color Roles

Colors are assigned meaning through three semantic groups:

**Background** (`color.background.*`)

- `default` / `elevated.{low|medium|high}`: Surface layers, from base to highest elevation
- `backdrop.{primary|secondary}`: Overlay scrims (65% / 35% dark)
- `fill.{strong|subtle|subdued|faint|transparent}`: Fill intensity scale, each with `default/hover/press`
- `fill.input`: Shared fill for all form components
- `fill.accent` / `success` / `warning` / `critical`: Status fills with `primary/secondary` prominence

**Foreground** (`color.foreground.*`)

- `primary` / `secondary`: Default text hierarchy (95% / 65% light)
- `inverse`: Text on strong backgrounds (95% dark)
- `accent` / `success` / `warning` / `critical`: Status text on neutral backgrounds
- `onAccent` / `onSuccess` / `onWarning` / `onCritical`: Text on corresponding status fills (`primary` = high contrast, `secondary` = lower)

**Border** (`color.border.*`)

- `strong` / `subtle` / `subdued` / `faint`: Decreasing border visibility
- `focus.default` / `focus.inverse`: Focus ring colors
- `critical`: Error-state borders
- `disabled`: Disabled component borders

### The Contrast Scale

A consistent pattern appears across background fills and borders:

| Level           | Opacity | Use when...                            |
| --------------- | ------- | -------------------------------------- |
| **strong**      | High    | Small surface area, needs to stand out |
| **subtle**      | Medium  | Needs presence but shouldn't dominate  |
| **subdued**     | Low     | Visible but quiet                      |
| **faint**       | Minimal | Barely visible, pair with a border     |
| **transparent** | Zero    | Invisible at rest, pair with a border  |

### State Pattern

Interactive color tokens follow a consistent state model:

```
*.default  → resting state
*.hover    → one step lighter on the opacity/palette scale
*.press    → same as default (no visual change on press)
```

### Disabled Pattern

Disabled states always combine two mechanisms:

1. A specific disabled color token (`fill.disabled.*`, `foreground.disabled.*`, `border.disabled`)
2. The `opacity.disabled` (0.5) applied to the **entire component**

---

## Dimension System

### Base Scale

The dimension scale uses rem values with a 1px = 0.0625rem base:

```
1 → 0.0625rem     16 → 1rem (base)      56 → 3.5rem
2 → 0.125rem      18 → 1.125rem         64 → 4rem
3 → 0.1875rem     20 → 1.25rem          80 → 5rem
4 → 0.25rem       24 → 1.5rem           96 → 6rem
6 → 0.375rem      28 → 1.75rem         120 → 7.5rem
8 → 0.5rem        32 → 2rem            160 → 10rem
10 → 0.625rem     40 → 2.5rem
12 → 0.75rem      48 → 3rem
14 → 0.875rem
```

A parallel `px` scale exists for values that must not scale with user font size (shadows, borders).

### How Components Reference Dimensions

Components never use raw pixel values. They reference the dimension scale through semantic tokens:

```json
"action.area.5xl":    "{size.dimension.48}"   → 3rem (48px)
"action.padding.5xl": "{size.dimension.20}"   → 1.25rem (20px)
"action.gap.5xl":     "{size.dimension.8}"    → 0.5rem (8px)
```

---

## Density System

Every semantic component token exists in both `high-density` and `low-density` variants. The structure is identical, only the referenced dimension values change.

### Example: Action (Button) Tokens

| Token                      | High Density | Low Density | Delta |
| -------------------------- | ------------ | ----------- | ----- |
| `action.area.5xl`          | 36px         | 48px        | +12px |
| `action.area.3xl`          | 28px         | 32px        | +4px  |
| `action.padding.5xl`       | 12px         | 20px        | +8px  |
| `action.radius.object.5xl` | 6px          | 10px        | +4px  |
| `action.adornment.5xl`     | 16px         | 20px        | +4px  |

### What changes between densities

- **Component heights** (area): larger in low density
- **Padding**: more generous in low density
- **Border radius**: proportionally larger in low density
- **Gaps**: wider in low density
- **Icon sizes**: slightly larger in low density
- **Typography sizes**: bigger in low density (e.g., `ui.lg`: 14px HD → 16px LD)

### What stays the same

- **All color tokens**: backgrounds, foregrounds, borders are identical
- **Border widths**: 1px/2px regardless of density
- **Animation tokens**: timing is density-independent
- **Opacity tokens**: state opacities don't change

---

## Typography System

Three text categories, each with its own size/spacing scale:

### Heading

For titles and section headers. Uses negative letter spacing (tighter) and the largest font sizes.

| Size | High Density | Low Density | Letter Spacing |
| ---- | ------------ | ----------- | -------------- |
| 4xl  | 52px         | 64px        | -0.035em       |
| 3xl  | 40px         | 48px        | -0.035em       |
| 2xl  | 36px         | 40px        | -0.035em       |
| xl   | 28px         | 32px        | -0.035em       |
| lg   | 24px         | 28px        | -0.025em       |
| md   | 18px         | 20px        | -0.015em       |
| sm   | 16px         | 18px        | -0.005em       |

### Text

For paragraphs, lists, and body content. Transitions from slightly negative to positive letter spacing at smaller sizes.

| Size | High Density | Low Density | Letter Spacing |
| ---- | ------------ | ----------- | -------------- |
| 2xl  | 20px         | 24px        | -0.01em        |
| xl   | 18px         | 20px        | 0em            |
| lg   | 16px         | 18px        | +0.01em        |
| md   | 14px         | 16px        | +0.02em        |
| sm   | 12px         | 14px        | +0.03em        |
| xs   | 10px         | 12px        | +0.04em        |

### UI

For component labels, controls, and interface text. Uses positive letter spacing (looser) for readability at small sizes.

| Size | High Density | Low Density | Letter Spacing | Line Height |
| ---- | ------------ | ----------- | -------------- | ----------- |
| lg   | 14px         | 16px        | +0.02em        | 140%        |
| md   | 12px         | 14px        | +0.03em        | 130%        |
| sm   | 11px         | 12px        | +0.03em        | 130%        |
| xs   | 10px         | 11px        | +0.04em        | 120%        |

### Code

Fixed at 12px in high density, 14px in low density. Uses the `code` font family (Recursive Mono).

### Typography Logic

The letter spacing follows an optical compensation rule:

- **Large text** gets tighter spacing (negative): large characters have natural visual space
- **Small text** gets looser spacing (positive): small characters need room to breathe

---

## Component Token Anatomy

Every component token file follows the same structural pattern:

```
component
  ├── area        → fixed height/width of the component
  ├── radius
  │   ├── object  → border radius of the component itself
  │   └── focus   → border radius of the focus indicator (always larger)
  ├── padding     → internal spacing (often split startEnd / topBottom)
  ├── gap         → spacing between child elements
  ├── icon        → icon dimensions within the component
  └── adornment   → decorative element dimensions
```

### Size Variants

Components use a t-shirt size scale: `5xl, 4xl, 3xl, 2xl, xl, lg, md, sm`

Not every component uses every size. The available sizes are specific to each component's design.

### Focus Radius Rule

The focus indicator radius is always **larger** than the object radius to create a consistent visual gap between the component edge and its focus ring:

```json
"radius.object.5xl": "{size.borderRadius.6}"    → 6px
"radius.focus.5xl":  "{size.borderRadius.10}"    → 10px (4px larger)
```

---

## Animation System

| Token                  | Value           | When to use                                              |
| ---------------------- | --------------- | -------------------------------------------------------- |
| `duration.125`         | 125ms           | Quick micro-interactions                                 |
| `duration.150`         | 150ms           | Standard transitions                                     |
| `duration.625`         | 625ms           | Medium animations                                        |
| `duration.750`         | 750ms           | Longer animations                                        |
| `duration.1000`        | 1000ms          | Extended animations                                      |
| `easing.linear`        | `0,0,1,1`       | Continuous animations (spinners)                         |
| `easing.easeInOutQuad` | `0.45,0,0.55,1` | Large component transitions (equal start/end speed)      |
| `easing.easeOutQuart`  | `0.25,1,0.5,1`  | Components entering the screen (fast start, slow finish) |
| `delay.300`            | 300ms           | Delayed animations                                       |

---

## Opacity States

| Token       | Value | When to use                                                |
| ----------- | ----- | ---------------------------------------------------------- |
| `highlight` | 0.2   | Highlighted text (search results). Pair with accent color. |
| `disabled`  | 0.5   | Applied to entire disabled component                       |
| `loading`   | 0.8   | Applied to components in loading state                     |
| `readOnly`  | 0.8   | Applied to read-only components                            |

---

## Shadow System

Shadows are organized by **direction** and **size**:

```
shadow.{direction}.{size}

direction: bottom, top, left, right
size:      sm, md
```

Each shadow is composed of multiple layers for realistic depth. They reference `color.transparent.dark.*` for shadow color and `size.dimension.px.*` for offset/spread values.

---

## Gradient System

11 named gradients, each flowing at 225deg between two palette colors:

```
gradient.blue    → purple.600 → blue.400
gradient.indigo  → pink.600 → indigo.400
gradient.purple  → red.600 → purple.400
...
```

The pattern cycles through adjacent palette hues: each gradient blends tone 600 of one hue with tone 400 of the next, creating a consistent warm-to-cool directional flow.

A parallel `gradientComponents` structure breaks each gradient into `angle` and `stops` for programmatic composition.

---

## Token Descriptions

A token's description is emitted as a JSDoc comment above that token in every flavor's
`tokens.js`, `tokens.mjs` and `tokens.d.ts`, so editors show it when a consumer hovers
`tokens.action.area["5xl"]` or `themeVars.action.area["5xl"]`. CSS, SCSS and JSON outputs do not
carry descriptions, and a description never changes a token's value or type.

The build reads the first non-empty of a leaf's `$description`, `description` and `comment`
fields. Where to author one depends on the token family:

| Family            | Sources                                                                                                    | Where the description is authored                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Stable            | `properties/color\|size\|font\|effect\|semantic`, and the top-level `animation`, `opacity`, `shadow` files | The leaf's `comment` field in the source JSON, edited by hand.                                                                |

Stable semantic files describe a size group on its first leaf only (for example
`action.area.5xl`), so only that leaf carries the JSDoc. Copy a description onto every leaf that
should show it.

`@epicgames/eds-react` carries the descriptions onto `themeVars` through
`packages/eds-react/src/theme/tokenTypes.generated.ts`, a copy of the low-density token types. The token build (`pnpm build:tokens`, or any script that builds
`@epicgames/eds-tokens`) writes it through `build:react-token-types`. It is gitignored, so it never
needs committing and cannot go stale; it is absent until tokens have been built, like `dist/`.

---

## Key Design Decisions

1. **Dark-first palette**: The 100 tone is darkest, 700 is lightest. This is a dark-theme-native system.

2. **Transparency over opacity**: Neutral UI colors use `color.transparent.light.*` rather than specific hex values. This allows them to work over any surface color.

3. **Press = Default**: The press state returns to the default color rather than going darker. This creates a "flash back" tactile effect.

4. **Density is dimension-only**: Switching density changes spacing and sizing but never colors, animations, or opacity. This keeps the visual language consistent while adapting to different layout needs.

5. **Semantic tokens are component-scoped**: Rather than generic "spacing-md" tokens, the system uses `action.padding.5xl`, `input.gap.lg`, etc. This ties sizing decisions directly to the component they belong to.

6. **Border radius scales with focus**: Every component defines both an `object` and `focus` radius, with the focus radius always being larger to maintain a consistent gap between the component and its focus ring.
