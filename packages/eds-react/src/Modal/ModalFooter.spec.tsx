import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../Button";
import { ModalFooter } from "./ModalFooter";
import { ModalContext } from "./ModalContext";
import type { ModalContextValue } from "./ModalContext";

describe("ModalFooter", () => {
  const defaultContext: ModalContextValue = {
    scrollPosition: "none",
    generatedId: "test-id",
    isOverflown: false,
    setScrollPosition: jest.fn(),
    setIsOverflown: jest.fn(),
  };

  const renderWithContext = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ui: React.ReactElement<any>,
    context: Partial<ModalContextValue> = {}
  ) => {
    return render(
      <ModalContext.Provider value={{ ...defaultContext, ...context }}>
        {ui}
      </ModalContext.Provider>
    );
  };

  it("renders close button", () => {
    renderWithContext(<ModalFooter closeButton={<Button>Cancel</Button>} />);

    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
  });

  it("renders submit button", () => {
    renderWithContext(<ModalFooter submitButton={<Button>Submit</Button>} />);

    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("renders both buttons", () => {
    renderWithContext(
      <ModalFooter
        closeButton={<Button>Cancel</Button>}
        submitButton={<Button>Submit</Button>}
      />
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("returns null when no buttons provided", () => {
    const { container } = renderWithContext(<ModalFooter />);

    expect(container).toBeEmptyDOMElement();
  });

  it("renders only close button when submit button not provided", () => {
    renderWithContext(<ModalFooter closeButton={<Button>Cancel</Button>} />);

    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Submit" })
    ).not.toBeInTheDocument();
  });

  it("renders only submit button when close button not provided", () => {
    renderWithContext(<ModalFooter submitButton={<Button>Submit</Button>} />);

    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Cancel" })
    ).not.toBeInTheDocument();
  });

  it("preserves existing button props", async () => {
    const onClick = jest.fn();
    renderWithContext(
      <ModalFooter
        closeButton={
          <Button onClick={onClick} variant="solid">
            Cancel
          </Button>
        }
      />
    );

    const button = screen.getByRole("button", { name: "Cancel" });
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("renders buttons in correct order (close, then submit)", () => {
    renderWithContext(
      <ModalFooter
        closeButton={<Button>Cancel</Button>}
        submitButton={<Button>Submit</Button>}
      />
    );

    const buttons = screen.getAllByRole("button");
    expect(buttons[0]).toHaveTextContent("Cancel");
    expect(buttons[1]).toHaveTextContent("Submit");
  });
});
