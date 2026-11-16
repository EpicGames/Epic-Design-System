# Class-Scoped Design Tokens

In addition to the standard `:root`-scoped CSS custom properties (`tokens.css`), the `@epicgames/eds-tokens` package now provides class-scoped versions (`tokens.scoped.css`) that allow you to target specific themes using CSS class selectors.

## Purpose

Class-scoped tokens solve a key challenge in incremental migrations and multi-theme applications: they allow you to apply design tokens to specific parts of your UI without affecting the global `:root` scope.

## Available Files

- `@epicgames/eds-tokens/low-density/tokens.scoped.css` - Low density theme scoped to `.eds-low-density-theme`
- `@epicgames/eds-tokens/high-density/tokens.scoped.css` - High density theme scoped to `.eds-high-density-theme`

## Usage

### Basic Import

```css
/* Import the class-scoped tokens */
@import '@epicgames/eds-tokens/low-density/tokens.scoped.css';
```

### Apply Theme to Container

```html
<div class="eds-low-density-theme">
  <!-- All elements in this container will use low-density tokens -->
  <button style="padding: var(--action-padding-xl)">Click me</button>
</div>
```

### Incremental Migration Example

During an incremental migration, you can use class-scoped tokens for specific components while the rest of your app uses a different theme:

```html
<body>
  <!-- Legacy app styles applied globally -->

  <div class="eds-low-density-theme">
    <!-- New EDS components use class-scoped tokens -->
    <header>...</header>
    <nav>...</nav>
  </div>

  <!-- Rest of legacy app -->
</body>
```

### Custom Theme Targeting in SASS

```scss
@use "@epicgames/eds-tokens/low-density/tokens.scoped.css";

.my-custom-component {
  // Target elements within the low-density theme
  .eds-low-density-theme & {
    padding: var(--action-padding-xl);
    background: var(--color-background-elevated-low);
  }
}
```

### Multi-Theme Application

```html
<!-- Light theme section -->
<section class="eds-low-density-theme">
  <h2>Light Theme Content</h2>
  <!-- Uses low-density tokens -->
</section>

<!-- High density section -->
<section class="eds-high-density-theme">
  <h2>High Density Content</h2>
  <!-- Uses high-density tokens -->
</section>
```

## Comparison: `:root` vs Class-Scoped

### Standard (`:root`-scoped)
```css
/* tokens.css */
:root {
  --action-area-5xl: 3rem;
  --color-background-default: #101014;
  /* ... */
}
```

**Use case**: Global theme applied to entire application

### Class-Scoped
```css
/* tokens.scoped.css */
.eds-low-density-theme {
  --action-area-5xl: 3rem;
  --color-background-default: #101014;
  /* ... */
}
```

**Use case**: Targeted theme applied to specific containers or during incremental migrations

## Relationship to `@epicgames/eds-react`

Note that `@epicgames/eds-react` uses Vanilla Extract's `createTheme()` which generates its own scoped class names (like `lowDensityThemeClass`). These class-scoped raw tokens are intended for:

1. **Non-React consumers** who want class-scoped tokens without Vanilla Extract
2. **Incremental migrations** where you're adopting EDS tokens gradually
3. **Custom styling** outside of React components

If you're using `@epicgames/eds-react` components, prefer using the React package's theme classes via `EDSProvider`.

## Technical Details

- Generated using Style Dictionary v5 with a custom formatter
- Uses the same token values as the standard `:root`-scoped files
- Selector format: `.eds-{density}-density-theme`
- All CSS custom property names remain identical to the `:root` versions
- No runtime overhead - pure CSS
