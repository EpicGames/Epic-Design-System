import { type ModalProps } from "../Modal";

export const buildContainerProps = (
  props: Pick<
    ModalProps,
    | "isOpen"
    | "onOpenChange"
    | "isDismissable"
    | "isDismissableWithEscapeKey"
    | "portalContainer"
    | "shouldCloseOnInteractOutside"
    | "containerProps"
  >
) => {
  const handleShouldCloseOnInteractOutside = (e: Element) => {
    return (
      !(
        e.hasAttribute("data-prevent-modal-close") ||
        e.closest("[data-prevent-modal-close='true']")
      ) &&
      (!props.shouldCloseOnInteractOutside ||
        props.shouldCloseOnInteractOutside(e))
    );
  };

  return {
    isOpen: props.isOpen,
    onOpenChange: props.onOpenChange,
    isDismissable: props.isDismissable,
    shouldCloseOnInteractOutside: handleShouldCloseOnInteractOutside,
    isKeyboardDismissDisabled: !props.isDismissableWithEscapeKey,
    UNSTABLE_portalContainer: props.portalContainer,
    ...props.containerProps,
  };
};
