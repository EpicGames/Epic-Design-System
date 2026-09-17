"use client";

import React from "react";
import { Stack } from "../Stack";
import { type Button, type ButtonProps } from "../Button";
import { useModalContext } from "./ModalContext";
import * as styles from "./ModalFooter.css";

export type ModalFooterProps = {
  /** Button for the close/cancel action button. */
  closeButton?: React.ComponentProps<typeof Button>;
  /** Button for the submit/primary action button. */
  submitButton?: React.ComponentProps<typeof Button>;
  /** Full width buttons. */
  fullWidthButtons?: boolean;
};

export const ModalFooter: React.FC<ModalFooterProps> = ({
  closeButton,
  submitButton,
  fullWidthButtons = false,
}) => {
  const { scrollPosition } = useModalContext();
  const showFooter = !!closeButton || !!submitButton;

  if (!showFooter) {
    return null;
  }

  return (
    <Stack
      direction="row"
      gap={8}
      className={styles.modalFooter({
        scrollPosition: scrollPosition,
      })}
      noWrap={fullWidthButtons}
    >
      {closeButton
        ? React.isValidElement<ButtonProps>(closeButton) &&
          React.cloneElement(closeButton, {
            fullWidth: fullWidthButtons,
          })
        : null}
      {submitButton
        ? React.isValidElement<ButtonProps>(submitButton) &&
          React.cloneElement(submitButton, {
            fullWidth: fullWidthButtons,
          })
        : null}
    </Stack>
  );
};

ModalFooter.displayName = "ModalFooter";
