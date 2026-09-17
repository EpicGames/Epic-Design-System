import React from "react";
import { DevConsole } from "../internal/devConsole";
import { type ScrollPosition } from "./Modal";

export type ModalContextValue = {
  scrollPosition: ScrollPosition;
  isOverflown: boolean;
  generatedId: string;
  setScrollPosition: (position: ScrollPosition) => void;
  setIsOverflown: (overflown: boolean) => void;
  /**
   * Close handler derived from the parent `<Modal>`'s `onOpenChange` prop:
   * `() => onOpenChange?.(false)`. `<ModalHeader>` falls back to this when no
   * explicit `close` prop is passed, so `<ModalHeader title="…" />` auto-wires
   * the X correctly. Undefined when the parent `<Modal>` has no
   * `onOpenChange` (rare — uncontrolled or fully-managed modals).
   */
  close?: () => void;
};

export const ModalContext = React.createContext<ModalContextValue | null>(null);

const logger = new DevConsole("ModalContext");

export const useModalContext = () => {
  const context = React.useContext(ModalContext);
  if (!context) {
    logger.error(
      "Modal components (`ModalHeader`, `ModalContent`, `ModalFooter`) must be used within a `Modal` component"
    );
    // Return a fallback context to prevent crashes
    return {
      scrollPosition: "none" as ScrollPosition,
      isOverflown: false,
      generatedId: "",
      setScrollPosition: () => {},
      setIsOverflown: () => {},
      close: undefined,
    };
  }
  return context;
};
