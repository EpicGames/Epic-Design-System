import { buildContainerProps } from "./buildContainerProps";

describe("buildContainerProps", () => {
  it("maps basic props correctly", () => {
    const onOpenChange = jest.fn();
    const result = buildContainerProps({
      isOpen: true,
      onOpenChange,
      isDismissable: true,
      isDismissableWithEscapeKey: true,
    });

    expect(result.isOpen).toBe(true);
    expect(result.onOpenChange).toBe(onOpenChange);
    expect(result.isDismissable).toBe(true);
    expect(result.isKeyboardDismissDisabled).toBe(false);
  });

  it("maps isKeyboardDismissDisabled correctly when isDismissableWithEscapeKey is false", () => {
    const result = buildContainerProps({
      isOpen: true,
      isDismissable: true,
      isDismissableWithEscapeKey: false,
    });

    expect(result.isKeyboardDismissDisabled).toBe(true);
  });

  it("maps isKeyboardDismissDisabled correctly when isDismissableWithEscapeKey is true", () => {
    const result = buildContainerProps({
      isOpen: true,
      isDismissable: true,
      isDismissableWithEscapeKey: true,
    });

    expect(result.isKeyboardDismissDisabled).toBe(false);
  });

  it("includes UNSTABLE_portalContainer when provided", () => {
    const portalContainer = document.createElement("div");
    const result = buildContainerProps({
      isOpen: true,
      portalContainer,
    });

    expect(result.UNSTABLE_portalContainer).toBe(portalContainer);
  });

  it("spreads containerProps", () => {
    const result = buildContainerProps({
      isOpen: true,
      containerProps: {
        className: "custom-class",
        "data-testid": "modal-container",
      },
    });

    expect(result.className).toBe("custom-class");
    expect(result["data-testid"]).toBe("modal-container");
  });

  describe("shouldCloseOnInteractOutside", () => {
    it("prevents close when element has data-prevent-modal-close attribute", () => {
      const result = buildContainerProps({
        isOpen: true,
        isDismissable: true,
      });

      const element = document.createElement("button");
      element.setAttribute("data-prevent-modal-close", "true");

      expect(result.shouldCloseOnInteractOutside(element)).toBe(false);
    });

    it("prevents close when element is inside element with data-prevent-modal-close", () => {
      const result = buildContainerProps({
        isOpen: true,
        isDismissable: true,
      });

      const parent = document.createElement("div");
      parent.setAttribute("data-prevent-modal-close", "true");
      const child = document.createElement("button");
      parent.appendChild(child);
      document.body.appendChild(parent);

      expect(result.shouldCloseOnInteractOutside(child)).toBe(false);

      document.body.removeChild(parent);
    });

    it("allows close when element does not have data-prevent-modal-close", () => {
      const result = buildContainerProps({
        isOpen: true,
        isDismissable: true,
      });

      const element = document.createElement("button");

      expect(result.shouldCloseOnInteractOutside(element)).toBe(true);
    });

    it("respects custom shouldCloseOnInteractOutside when provided", () => {
      const customHandler = jest.fn().mockReturnValue(false);
      const result = buildContainerProps({
        isOpen: true,
        isDismissable: true,
        shouldCloseOnInteractOutside: customHandler,
      });

      const element = document.createElement("button");
      const shouldClose = result.shouldCloseOnInteractOutside(element);

      expect(customHandler).toHaveBeenCalledWith(element);
      expect(shouldClose).toBe(false);
    });

    it("combines data-prevent-modal-close with custom handler", () => {
      const customHandler = jest.fn().mockReturnValue(true);
      const result = buildContainerProps({
        isOpen: true,
        isDismissable: true,
        shouldCloseOnInteractOutside: customHandler,
      });

      const element = document.createElement("button");
      element.setAttribute("data-prevent-modal-close", "true");
      const shouldClose = result.shouldCloseOnInteractOutside(element);

      // Should prevent close due to data attribute, custom handler shouldn't be called
      expect(customHandler).not.toHaveBeenCalled();
      expect(shouldClose).toBe(false);
    });

    it("calls custom handler when no data-prevent-modal-close", () => {
      const customHandler = jest.fn().mockReturnValue(true);
      const result = buildContainerProps({
        isOpen: true,
        isDismissable: true,
        shouldCloseOnInteractOutside: customHandler,
      });

      const element = document.createElement("button");
      const shouldClose = result.shouldCloseOnInteractOutside(element);

      expect(customHandler).toHaveBeenCalledWith(element);
      expect(shouldClose).toBe(true);
    });
  });
});
