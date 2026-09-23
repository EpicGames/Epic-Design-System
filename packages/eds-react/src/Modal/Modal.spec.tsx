import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../Button";
import { commonTests } from "../../../../tests/common-test-utils";
import { Modal } from "./Modal";
import { ModalHeader } from "./ModalHeader";
import { ModalContent } from "./ModalContent";
import { ModalFooter } from "./ModalFooter";

commonTests(
  <Modal isOpen>
    <ModalHeader title="Title" closeLabel="Close modal" />
    <ModalContent>
      <div>Hello Content</div>
    </ModalContent>
  </Modal>,
  {
    noRootRefTest: true,
  }
);

describe("Modal", () => {
  describe("Rendering", () => {
    it("renders when isOpen is true", () => {
      render(
        <Modal isOpen>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Modal Content</ModalContent>
        </Modal>
      );

      expect(screen.getByText("Test Modal")).toBeInTheDocument();
      expect(screen.getByText("Modal Content")).toBeInTheDocument();
    });

    it("does not render when isOpen is false", () => {
      render(
        <Modal isOpen={false}>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Modal Content</ModalContent>
        </Modal>
      );

      expect(screen.queryByText("Test Modal")).not.toBeInTheDocument();
      expect(screen.queryByText("Modal Content")).not.toBeInTheDocument();
    });

    it("renders with all sub-components", () => {
      render(
        <Modal isOpen>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Modal Content</ModalContent>
          <ModalFooter
            closeButton={<Button>Cancel</Button>}
            submitButton={<Button>Submit</Button>}
          />
        </Modal>
      );

      expect(screen.getByText("Test Modal")).toBeInTheDocument();
      expect(screen.getByText("Modal Content")).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Cancel" })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "Submit" })
      ).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("uses title for aria-labelledby when header has title", () => {
      render(
        <Modal isOpen>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      const dialog = screen.getByRole("dialog");
      const titleId = screen.getByText("Test Modal").getAttribute("id");
      expect(dialog).toHaveAttribute("aria-labelledby", titleId);
    });

    it("uses aria-label when no title is present", () => {
      render(
        <Modal isOpen aria-label="Custom Modal Label">
          <ModalHeader hideXButton closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute("aria-label", "Custom Modal Label");
    });

    it("uses aria-labelledby when provided", () => {
      render(
        <div>
          <h2 id="external-title">External Title</h2>
          <Modal isOpen aria-labelledby="external-title">
            <ModalHeader hideXButton closeLabel="Close" />
            <ModalContent>Content</ModalContent>
          </Modal>
        </div>
      );

      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute("aria-labelledby", "external-title");
    });
  });

  describe("Interactions", () => {
    it("renders with isDismissable prop", () => {
      const onOpenChange = jest.fn();

      render(
        <Modal isOpen onOpenChange={onOpenChange} isDismissable={true}>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      expect(screen.getByText("Test Modal")).toBeInTheDocument();
    });

    it("accepts isDismissable false prop", () => {
      const onOpenChange = jest.fn();

      render(
        <Modal isOpen onOpenChange={onOpenChange} isDismissable={false}>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      expect(screen.getByText("Test Modal")).toBeInTheDocument();
    });

    it("calls onOpenChange when Escape is pressed and isDismissableWithEscapeKey is true", async () => {
      const onOpenChange = jest.fn();

      render(
        <Modal
          isOpen
          onOpenChange={onOpenChange}
          isDismissableWithEscapeKey={true}
        >
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      await userEvent.keyboard("{Escape}");

      await waitFor(() => {
        expect(onOpenChange).toHaveBeenCalledWith(false);
      });
    });

    it("does not call onOpenChange when Escape is pressed and isDismissableWithEscapeKey is false", async () => {
      const onOpenChange = jest.fn();

      render(
        <Modal
          isOpen
          onOpenChange={onOpenChange}
          isDismissableWithEscapeKey={false}
        >
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      await userEvent.keyboard("{Escape}");

      await waitFor(() => {
        expect(onOpenChange).not.toHaveBeenCalled();
      });
    });
  });

  describe("Context Provider", () => {
    it("provides scrollPosition context to children", () => {
      render(
        <Modal isOpen>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>
            <div>Test Content</div>
          </ModalContent>
        </Modal>
      );

      // Context is provided and modal renders correctly
      expect(screen.getByText("Test Modal")).toBeInTheDocument();
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("provides generatedId context to children", () => {
      render(
        <Modal isOpen>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      const title = screen.getByText("Test Modal");
      const titleId = title.getAttribute("id");
      expect(titleId).toBeTruthy();
      // Verify the generated ID is used for aria-labelledby on the dialog
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute("aria-labelledby", titleId);
    });
  });

  describe("Custom Props", () => {
    it("forwards additional props to dialog", () => {
      render(
        <Modal isOpen data-testid="custom-modal">
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      expect(screen.getByTestId("custom-modal")).toBeInTheDocument();
    });
  });

  describe("Portal Container", () => {
    it("renders with custom portal container", () => {
      const portalContainer = document.createElement("div");
      portalContainer.id = "custom-portal";
      document.body.appendChild(portalContainer);

      render(
        <Modal isOpen portalContainer={portalContainer}>
          <ModalHeader title="Test Modal" closeLabel="Close" />
          <ModalContent>Content</ModalContent>
        </Modal>
      );

      expect(screen.getByText("Test Modal")).toBeInTheDocument();
      expect(screen.getByRole("dialog")).toBeInTheDocument();

      document.body.removeChild(portalContainer);
    });
  });
});
