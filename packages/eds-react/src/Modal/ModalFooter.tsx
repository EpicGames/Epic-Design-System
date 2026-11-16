"use client";

import React from "react";
import { Stack } from "../Stack";
import { type ButtonProps } from "../Button";
import { useModalContext } from "./ModalContext";
import * as styles from "./ModalFooter.css";

export type ModalFooterProps = {
  /** `<Button>` element for the close/cancel action, e.g. `<Button>Cancel</Button>`. */
  closeButton?: React.ReactElement<ButtonProps>;
  /** `<Button>` element for the submit/primary action, e.g. `<Button>Submit</Button>`. */
  submitButton?: React.ReactElement<ButtonProps>;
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
