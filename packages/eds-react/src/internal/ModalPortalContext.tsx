"use client";

import React from "react";

/**
 * Context for providing a portal container element from Modal to child components.
 * This allows components like ComboBox, DateField, etc. to portal their dropdowns
 * inside the modal instead of to document.body, preventing issues with the
 * `inert` attribute that react-aria adds to elements outside the modal.
 */
export const ModalPortalContext = React.createContext<HTMLElement | null>(null);

/**
 * Hook to get the modal portal container.
 * Returns null if not inside a Modal, allowing components to fall back to document.body.
 */
export const useModalPortalContainer = () => {
  return React.useContext(ModalPortalContext);
};
