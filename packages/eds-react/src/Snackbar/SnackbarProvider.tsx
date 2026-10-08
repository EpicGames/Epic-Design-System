"use client";
import React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cx } from "classix";
import { Stack } from "../Stack";
import { noInlineLink } from "../internal/specialCases.css";
import type { SnackbarProps } from "./Snackbar";
import { Snackbar } from "./Snackbar";
import * as styles from "./Snackbar.css";
import type { ViewportVariants } from "./Snackbar.css";
import { SnackbarContext } from "./SnackbarContext";

export type { SnackbarStatus } from "./SnackbarContext";

export type SnackbarProviderProps = Pick<
  ToastPrimitive.ToastProviderProps,
  "duration" | "children"
> &
  ViewportVariants;

let lastId = 0;
const uniqueId = () => `snackbar-${lastId++}`;

export const SnackbarProvider = ({
  children,
  position = "bottomRight",
  duration = 5000,
  ...props
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: SnackbarProviderProps): React.ReactElement<any> => {
  const [snackbars, setSnackbars] = React.useState(new Map());

  const handleAddSnackbar = React.useCallback((toast: SnackbarProps) => {
    const id = uniqueId();
    setSnackbars(prev => {
      const newMap = new Map(prev);
      newMap.set(id, toast);
      return newMap;
    });
    return id;
  }, []);

  const handleRemoveSnackbar = React.useCallback((id: string) => {
    setSnackbars(prev => {
      const newMap = new Map(prev);
      newMap.delete(id);
      return newMap;
    });
  }, []);

  const ctxValue = React.useMemo(
    () => ({
      success: (toast: SnackbarProps) =>
        handleAddSnackbar({ ...toast, status: "success" }),
      neutral: (toast: SnackbarProps) =>
        handleAddSnackbar({ ...toast, status: "neutral" }),
      warning: (toast: SnackbarProps) =>
        handleAddSnackbar({ ...toast, status: "warning" }),
      critical: (toast: SnackbarProps) =>
        handleAddSnackbar({ ...toast, status: "critical" }),
    }),
    [handleAddSnackbar]
  );

  const snackbarElements = Array.from(snackbars).map(
    ([id, toast]: [string, SnackbarProps]) => (
      <Snackbar
        {...toast}
        key={id}
        id={id}
        onCloseAnimationEnd={e => {
          handleRemoveSnackbar(id);
          if (toast.onCloseAnimationEnd) toast.onCloseAnimationEnd(e);
        }}
      />
    )
  );

  return (
    <SnackbarContext.Provider value={ctxValue}>
      <ToastPrimitive.Provider {...props} duration={duration}>
        {children}
        {snackbarElements}
        <Stack
          as={ToastPrimitive.Viewport}
          noWrap
          className={cx(styles.viewport({ position }), noInlineLink)}
          direction={position?.startsWith("top") ? "column-reverse" : "column"} // Rendering the components in different order based on position doesn't work with Radix Toast.
          gap={0}
          // Tell `Modal`'s `shouldCloseOnInteractOutside` guard
          // (`buildContainerProps.ts`) to treat the snackbar viewport — and any
          // snackbar pill inside it — as part of the modal surface, so a click
          // on or inside a snackbar fired from within an open dismissable
          // modal does not dismiss the modal. Mirrors the pattern used by
          // `Tooltip`, `ComboBox`, and `DateField` popovers.
          data-prevent-modal-close="true"
          // Exempt the viewport from a Modal's `ariaHideOutside` focus trap so
          // the snackbar stays interactive above an open modal.
          data-react-aria-top-layer="true"
        />
      </ToastPrimitive.Provider>
    </SnackbarContext.Provider>
  );
};
