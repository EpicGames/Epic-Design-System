"use client";

import { cx } from "classix";
import React from "react";
import {
  Dialog as BaseDialog,
  type DialogProps as BaseDialogProps,
  Modal as BaseModal,
  ModalOverlay,
} from "react-aria-components";
import { useId } from "react";
import { DevConsole } from "../internal/devConsole";
import { useThemeClass } from "../EDSProvider";
import { ModalPortalContext } from "../internal/ModalPortalContext";
import { ModalContext } from "./ModalContext";
import { buildContainerProps } from "./utils/buildContainerProps";
import { useModalChildren } from "./hooks/useModalChildren";
import * as styles from "./Modal.css";
import type { Variants } from "./Modal.css";

export type DialogMode = "non-critical" | "critical";

export type ScrollPosition = "top" | "middle" | "bottom" | "none";

export type ModalProps = {
  /**
   * The children of the modal. Should contain:
   * - 1. ModalHeader (optional)
   * - 2. ModalContent (required)
   * - 3. ModalFooter (optional)
   */
  children: React.ReactNode;
  /** Whether the modal is open. */
  isOpen: boolean;
  /** Handler that is called when the modal's open state changes. */
  onOpenChange?: (isOpen: boolean) => void;
  /**
   * Whether to close the modal when the user interacts outside it. Only applicable when overlay is used.
   * @default true
   */
  isDismissable?: boolean;
  /**
   * Whether pressing the escape key should close the modal. Only applicable when overlay is used.
   * @default true
   */
  isDismissableWithEscapeKey?: boolean;
  /**
   * Handler which decides whether `onOpenChange(false)` should be called when
   * `isDismissable` is `true` and the user interacts outside the modal.
   * By default the modal closes on any interaction outside the overlay ref.
   */
  shouldCloseOnInteractOutside?: (element: Element) => boolean;
  /** Props for the outer container. Can be used to e.g. set a custom z-index. */
  containerProps?: {
    /** The CSS className for the container element. */
    className?: string;
    /** The inline style for the container element. */
    style?: React.CSSProperties;
  };
  /**
   * Container element in which the overlay portal will be placed.
   * @default document.body
   */
  portalContainer?: Element;
  /** The ref for the container element. */
  ref?: React.Ref<HTMLDivElement>;
  /**
   * Position.
   * @default "center"
   */
  position?: Variants["position"];
  /**
   * Width.
   * @default 480
   */
  width?: Variants["width"];
  /**
   * No overlay.
   */
  noOverlay?: Variants["noOverlay"];
} & Omit<BaseDialogProps, "slot" | "children">;

const logger = new DevConsole("Modal");

const ModalComponent = React.forwardRef(function Modal(
  props: ModalProps,
  modalRef: ModalProps["ref"]
) {
  const {
    width = 480,
    noOverlay,
    position = "center",
    children,
    isOpen,
    onOpenChange,
    isDismissable = true,
    isDismissableWithEscapeKey = true,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    containerProps,
    shouldCloseOnInteractOutside,
    ...dialogProps
  } = props;

  const [isOverflown, setIsOverflown] = React.useState<boolean>(false);
  const [scrollPosition, setScrollPosition] =
    React.useState<ScrollPosition>("none");
  const [portalContainer, setPortalContainer] =
    React.useState<HTMLElement | null>(null);

  const themeClass = useThemeClass();
  const generatedId = useId();

  // Extract headerTitle and fullWidthButtons from children, and validate count
  const { headerTitle, fullWidthButtons } = useModalChildren(children);

  if (!headerTitle && !ariaLabelledBy && !ariaLabel) {
    logger.error(
      "Please provide `aria-label` or `aria-labelledby` if there is no title in the `ModalHeader`, or if a custom or no header is used."
    );
  }

  const contextValue = React.useMemo(
    () => ({
      scrollPosition,
      isOverflown,
      generatedId,
      setScrollPosition,
      setIsOverflown,
      // Derive a default close handler from `onOpenChange` so `<ModalHeader>`'s
      // X button auto-wires without consumers having to thread `close` through.
      // Undefined when the parent has no `onOpenChange` — rare uncontrolled
      // case where the consumer is fully managing isOpen elsewhere.
      close: onOpenChange ? () => onOpenChange(false) : undefined,
    }),
    [scrollPosition, isOverflown, generatedId, onOpenChange]
  );

  const modalContent = (
    <ModalPortalContext.Provider value={portalContainer}>
      <ModalContext.Provider value={contextValue}>
        <BaseDialog
          {...dialogProps}
          className={cx(
            themeClass,
            styles.modalContent({ scrollable: isOverflown }),
            dialogProps.className
          )}
          // @ts-ignore
          role={dialogProps.role}
          ref={modalRef}
          aria-label={!headerTitle ? ariaLabel : undefined}
          aria-labelledby={headerTitle ? generatedId : ariaLabelledBy}
        >
          {children}
          {/* Portal container for components like ComboBox to render their dropdowns inside the modal */}
          <div ref={setPortalContainer} />
        </BaseDialog>
      </ModalContext.Provider>
    </ModalPortalContext.Provider>
  );

  const _containerProps = buildContainerProps({
    isOpen,
    onOpenChange,
    isDismissable,
    isDismissableWithEscapeKey,
    portalContainer: props.portalContainer,
    shouldCloseOnInteractOutside,
    containerProps,
  });

  if (noOverlay) {
    return (
      <BaseModal
        {..._containerProps}
        className={cx(
          styles.containerClasses({
            width,
            fullWidthButtons,
            position,
            noOverlay: !!noOverlay,
          }),
          containerProps?.className
        )}
      >
        {modalContent}
      </BaseModal>
    );
  }

  return (
    <ModalOverlay
      {..._containerProps}
      className={cx(
        themeClass,
        styles.containerClasses({
          width,
          fullWidthButtons,
          position,
          noOverlay: !!noOverlay,
        }),
        containerProps?.className
      )}
    >
      <BaseModal className={styles.modal}>{modalContent}</BaseModal>
    </ModalOverlay>
  );
});

ModalComponent.displayName = "Modal";

export const Modal = ModalComponent;
