# Theme Classes for SASS

The `@epicgames/eds-react` package exports dynamically-generated Vanilla Extract theme class names as SASS variables, enabling SASS interpolation for theme-scoped styling.

## Purpose

When using Vanilla Extract's `createTheme()`, class names are generated at build time with hashed values (e.g., `eds_311_m0fvud0`). These SASS variables allow you to reference these dynamic class names in your SASS code for targeted theme styling.

## Available Variables

```scss
@use "@epicgames/eds-react/theme-classes.scss" as theme;

// Available variables:
// theme.$lowDensity  - Low density theme class (e.g., "eds_311_m0fvud0")
// theme.$highDensity - High density theme class (e.g., "eds_311_jje3030")
```

## Usage

### Basic Theme Targeting

Target elements within a specific theme container:

```scss
@use "@epicgames/eds-react/theme-classes.scss" as theme;

.my-custom-component {
  // Styles that apply within the low-density theme
  :global(#{theme.$lowDensity}) & {
    padding: 16px;
    background: var(--color-background-elevated-low);
  }

  // Styles that apply within the high-density theme
  :global(#{theme.$highDensity}) & {
    padding: 12px;
    background: var(--color-background-elevated-medium);
  }
}
```

### Parent Selector Pattern

Apply styles when the component is a descendant of a themed container:

```scss
@use "@epicgames/eds-react/theme-classes.scss" as theme;

.my-component {
  color: var(--color-foreground-primary);

  // Override styles when inside low-density theme
  :global(.#{theme.$lowDensity}) & {
    font-size: 16px;
  }

  // Override styles when inside high-density theme
  :global(.#{theme.$highDensity}) & {
    font-size: 14px;
  }
}
```

### Responsive Theme Switching

```scss
@use "@epicgames/eds-react/theme-classes.scss" as theme;

.layout {
  // Mobile: high-density theme
  @media (max-width: 768px) {
    &:global(.#{theme.$highDensity}) {
      padding: 8px;
    }
  }

  // Desktop: low-density theme
  @media (min-width: 769px) {
    &:global(.#{theme.$lowDensity}) {
      padding: 24px;
    }
  }
}
```

## Real-World Example

During an incremental migration, you may need to style custom components that exist alongside EDS components:

```scss
@use "@epicgames/eds-react/theme-classes.scss" as theme;

.legacy-card {
  // Base styles for legacy card
  border: 1px solid #ccc;
  padding: 20px;

  // When migrated section uses low-density theme
  :global(.#{theme.$lowDensity}) & {
    // Match EDS token values
    border-color: var(--color-border-subtle);
    padding: var(--action-padding-5xl);
    border-radius: var(--action-radius-object-5xl);
  }

  // When migrated section uses high-density theme
  :global(.#{theme.$highDensity}) & {
    border-color: var(--color-border-subtle);
    padding: var(--action-padding-4xl);
    border-radius: var(--action-radius-object-4xl);
  }
}
```

## Integration with React

In your React application:

```tsx
import { EDSProvider } from '@epicgames/eds-react';
import { lowDensityThemeClass } from '@epicgames/eds-react/theme/lowDensity.css';

function App() {
  return (
    <div className={lowDensityThemeClass}>
      <EDSProvider themeClass={lowDensityThemeClass}>
        {/* EDS components use theme via EDSProvider */}
        <Button>EDS Button</Button>

        {/* Custom SASS-styled components inherit theme via CSS cascade */}
        <div className="my-custom-component">
          Custom styled with SASS
        </div>
      </EDSProvider>
    </div>
  );
}
```

## How It Works

1. **Vanilla Extract Generation**: The `createTheme()` function generates unique class names at build time
2. **Rollup Plugin Extraction**: The `rollup-plugin-component-classes` plugin extracts these class names during build
3. **SASS Variable Export**: The plugin writes the class names to `theme-classes.scss` as SASS variables
4. **SASS Interpolation**: You use `#{theme.$lowDensity}` to inject the actual class name string into your CSS

## Build-Time vs Runtime

- **Build-time**: Vanilla Extract generates class names → Plugin extracts to SCSS
- **Runtime**: No overhead, pure CSS with final class names baked in

## Comparison to Raw Tokens

For reference, `@epicgames/eds-tokens` also provides class-scoped tokens:

```css
/* @epicgames/eds-tokens/low-density/tokens.scoped.css */
.eds-low-density-theme {
  --action-area-5xl: 3rem;
  /* ... */
}
```

Use `@epicgames/eds-react/theme-classes.scss` when:
- You're using `@epicgames/eds-react` components and want to style custom elements consistently
- You need to reference the exact Vanilla Extract class names used by React components

Use `@epicgames/eds-tokens` scoped tokens when:
- You're not using `@epicgames/eds-react` components
- You want raw token values without React/Vanilla Extract dependencies
- You're doing an incremental migration with raw tokens only

## See Also

- Button classes: `@epicgames/eds-react/button-classes.scss` - Exports Button component class names
- Theme variables: `@epicgames/eds-react/theme-vars` - JS/TS exports of theme token values
