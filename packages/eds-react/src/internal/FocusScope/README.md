# FocusScope

The focus management utility.

## FocusScopeProvider

The provider's primary goal is to separate different focus scopes and store the focus nodes from the hook.

### Usage

```tsx
<FocusScopeProvider scopeRef={scopeRef}>
  {children}
</FocusScopeProvider>
```

### Props

| Prop | Type | Description |
|------|------|-------------|
| `scopeRef` | `RefObject<HTMLElement>` | Reference to the element that defines the focus scope boundary |
| `children` | `ReactNode` | Child components within the focus scope |

### Example

```tsx
import React from "react";
import { FocusScopeProvider } from "../internal/FocusScope";

export const List: React.FC<React.PropsWithChildren> = ({ children }) => {
  const listRef = React.useRef<HTMLUListElement>(null);

  return (
    <FocusScopeProvider scopeRef={listRef}>
      <ul>{children}</ul>
    </FocusScopeProvider>
  );
};
```

## useFocusScope

The hook's primary goal is to provide a management API for focus node and tabbable nodes, such as state, traversal methods, and group control.

### Usage

```tsx
const state = useFocusScope(ref, options);
```

or

```tsx
const state = useFocusScope(ref, callback);
```

### Parameters

- **ref** (`RefObject<HTMLElement>`): Reference to the focusable element
- **options** (`Options | Callback`): Configuration options or callback function

### Options

Configuration object for controlling focus scope behavior:

| Option | Type | Description |
|--------|------|-------------|
| `groups` | `Array<{ name: string }>` | Groups this focus node belongs to for collective control |
| `onFocusIn` | `(event: FocusEvent) => void` | Callback when focus enters this node |
| `onFocusOut` | `(event: FocusEvent) => void` | Callback when focus leaves this node |

### State

The hook returns a state object with the following properties:

| Property | Type | Description |
|----------|------|-------------|
| `active` | `number` (-1, 0, or undefined) | Indicates if this node should be in the tab order (-1: not tabbable but focusable, 0: tabbable, undefined: not in focus management) |
| `activeIn` | `boolean` | True if any descendant of this node is active |
| `focused` | `boolean` | True if this node currently has focus |
| `focusedIn` | `boolean` | True if any descendant of this node currently has focus |
| `next` | `() => void` | Method to move focus to the next tabbable element |
| `previous` | `() => void` | Method to move focus to the previous tabbable element |
| `first` | `() => void` | Method to move focus to the first tabbable element |
| `last` | `() => void` | Method to move focus to the last tabbable element |

### Example

```tsx
import React from "react";
import { useFocusScope } from "../internal/FocusScope";

export const ListItem: React.FC<React.PropsWithChildren> = ({ children }) => {
  const listItemRef = React.useRef<HTMLLIElement>(null);
  const { active } = useFocusScope(listItemRef, {
    groups: [{ name: "list-item" }],
  });

  return (
    <li
      ref={listItemRef}
      /**
       * Providing `tabIndex` depends on the requirement and whether the node is focusable.
       * In addition to the `active` state, the `activeIn`, `focused`, and `focusedIn` states can be used the same as `tabIndex` can be a static value. */
      tabIndex={active}
    >
      {children}
    </li>
  );
};
```

## Examples

Please look at the [Table](../../Table) implementation as a comprehensive example of using `FocusScope`.
