"use client";

import React from "react";
import { Heading as BaseHeading } from "react-aria-components";
import { Stack } from "../Stack";
import { Text } from "../Text";
import { XButton } from "../XButton";
import { DevConsole } from "../internal/devConsole";
import { type Variants as XButtonVariants } from "../XButton/XButton.css";
import { useModalContext } from "./ModalContext";
import * as styles from "./ModalHeader.css";

const logger = new DevConsole("ModalHeader");

export type ModalHeaderProps = {
  /** The title eyebrow of the modal. */
  eyebrow?: React.ReactNode;
  /** The title of the modal. */
  title?: React.ReactNode;
  /** Hide X button in top right corner. */
  hideXButton?: boolean;
  /** Accessibility label for the close button. */
  closeLabel?: string;
  /**
   * XButton size.
   * @default "xl"
   */
  xButtonSize?: XButtonVariants["size"];
  /**
   * Optional override for the X button's close handler.
   *
   * The X is auto-wired to the parent `<Modal>`'s `onOpenChange(false)` via
   * `ModalContext`, so most callsites can omit this prop entirely. Pass
   * `close` explicitly only for advanced cases that need to interrupt or
   * extend the default close behaviour — e.g. "confirm before closing"
   * flows, custom analytics on dismiss, or modals where the X should do
   * something different from the parent's onOpenChange.
   */
  close?: () => void;
};

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  eyebrow,
  title,
  hideXButton,
  closeLabel,
  xButtonSize = "xl",
  close,
}) => {
  const {
    scrollPosition,
    generatedId,
    close: contextClose,
  } = useModalContext();

  if (!title && hideXButton) {
    return null;
  }

  if (!hideXButton && !closeLabel) {
    logger.error("Please provide `closeLabel`.");
  }

  // The X button uses the explicit `close` prop when provided, otherwise
  // falls back to the close handler derived from the parent Modal's
  // `onOpenChange`. If neither is available the X is dead — surface it.
  const handleClose = close ?? contextClose;
  if (!hideXButton && !handleClose) {
    logger.error(
      "ModalHeader's X button has no close handler. Pass `onOpenChange` to the parent `<Modal>` (preferred) or pass `close` directly to `<ModalHeader>`."
    );
  }

  return (
    <Stack
      direction="row"
      align="center"
      justify={!title && !eyebrow ? "end" : "space-between"}
      noWrap
      className={styles.modalHeader({
        scrollPosition,
      })}
    >
      {(eyebrow || title) && (
        <Stack
          direction="column"
          align="start"
          justify="center"
          gap={4}
          className={styles.modalTitle}
        >
          {eyebrow && (
            <Text variant="eyebrowMD" color={"secondary"}>
              {eyebrow}
            </Text>
          )}
          {title && (
            <Text
              id={generatedId}
              as={BaseHeading}
              variant={"headingLG"}
              slot="title"
            >
              {title}
            </Text>
          )}
        </Stack>
      )}
      {!hideXButton && (
        <XButton
          size={xButtonSize}
          onClick={handleClose}
          aria-label={closeLabel}
        />
      )}
    </Stack>
  );
};

ModalHeader.displayName = "ModalHeader";
