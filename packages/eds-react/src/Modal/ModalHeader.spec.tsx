import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ModalHeader } from "./ModalHeader";
import { ModalContext } from "./ModalContext";
import type { ModalContextValue } from "./ModalContext";

describe("ModalHeader", () => {
  const defaultContext: ModalContextValue = {
    scrollPosition: "none",
    generatedId: "test-id",
    isOverflown: false,
    setScrollPosition: jest.fn(),
    setIsOverflown: jest.fn(),
    close: undefined,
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

  it("renders title", () => {
    renderWithContext(<ModalHeader title="Test Title" closeLabel="Close" />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders eyebrow", () => {
    renderWithContext(
      <ModalHeader
        title="Test Title"
        eyebrow="Test Eyebrow"
        closeLabel="Close"
      />
    );

    expect(screen.getByText("Test Eyebrow")).toBeInTheDocument();
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });

  it("renders close button by default", () => {
    renderWithContext(
      <ModalHeader title="Test Title" closeLabel="Close modal" />
    );

    const closeButton = screen.getByRole("button", { name: "Close modal" });
    expect(closeButton).toBeInTheDocument();
  });

  it("hides close button when hideXButton is true", () => {
    renderWithContext(
      <ModalHeader title="Test Title" closeLabel="Close" hideXButton={true} />
    );

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("returns null when no title and hideXButton is true", () => {
    const { container } = renderWithContext(
      <ModalHeader closeLabel="Close" hideXButton={true} />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("uses generated ID for title", () => {
    renderWithContext(<ModalHeader title="Test Title" closeLabel="Close" />, {
      generatedId: "custom-id",
    });

    const title = screen.getByText("Test Title");
    expect(title).toHaveAttribute("id", "custom-id");
  });

  it("calls close handler when close button is clicked", async () => {
    const close = jest.fn();
    renderWithContext(
      <ModalHeader title="Test Title" closeLabel="Close" close={close} />
    );

    const closeButton = screen.getByRole("button", { name: "Close" });
    await userEvent.click(closeButton);

    expect(close).toHaveBeenCalledTimes(1);
  });

  it("renders title as ReactNode", () => {
    renderWithContext(
      <ModalHeader
        title={<span data-testid="custom-title">Custom Title</span>}
        closeLabel="Close"
      />
    );

    expect(screen.getByTestId("custom-title")).toBeInTheDocument();
    expect(screen.getByText("Custom Title")).toBeInTheDocument();
  });

  it("renders eyebrow as ReactNode", () => {
    renderWithContext(
      <ModalHeader
        title="Title"
        eyebrow={<span data-testid="custom-eyebrow">Custom Eyebrow</span>}
        closeLabel="Close"
      />
    );

    expect(screen.getByTestId("custom-eyebrow")).toBeInTheDocument();
    expect(screen.getByText("Custom Eyebrow")).toBeInTheDocument();
  });

  describe("close handler resolution", () => {
    it("falls back to ModalContext.close when no `close` prop is passed", async () => {
      const contextClose = jest.fn();
      renderWithContext(
        <ModalHeader title="Test Title" closeLabel="Close modal" />,
        { close: contextClose }
      );

      const closeButton = screen.getByRole("button", { name: "Close modal" });
      await userEvent.click(closeButton);

      expect(contextClose).toHaveBeenCalledTimes(1);
    });

    it("explicit `close` prop overrides ModalContext.close", async () => {
      const contextClose = jest.fn();
      const propClose = jest.fn();
      renderWithContext(
        <ModalHeader
          title="Test Title"
          closeLabel="Close modal"
          close={propClose}
        />,
        { close: contextClose }
      );

      const closeButton = screen.getByRole("button", { name: "Close modal" });
      await userEvent.click(closeButton);

      expect(propClose).toHaveBeenCalledTimes(1);
      expect(contextClose).not.toHaveBeenCalled();
    });
  });

  describe("missing-handler dev warning", () => {
    let consoleErrorSpy: jest.SpyInstance;

    beforeEach(() => {
      consoleErrorSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});
    });

    afterEach(() => {
      consoleErrorSpy.mockRestore();
    });

    /**
     * The expected message text from `ModalHeader.tsx`. Regex so the
     * assertion isn't brittle against minor wording tweaks.
     */
    const noHandlerWarning = /ModalHeader's X button has no close handler\./;

    const findCalls = (): unknown[][] => {
      const calls = consoleErrorSpy.mock.calls as unknown as unknown[][];
      return calls.filter(call => {
        const [prefix, args] = call as [unknown, unknown];
        if (prefix !== "ModalHeader:" || !Array.isArray(args)) return false;
        return args.some(
          (arg: unknown) =>
            typeof arg === "string" && noHandlerWarning.test(arg)
        );
      });
    };

    it("logs an error when X is rendered with no `close` prop and no context close", () => {
      // Default context fixture has `close: undefined`.
      renderWithContext(<ModalHeader title="Test Title" closeLabel="Close" />);

      expect(findCalls()).toHaveLength(1);
    });

    it("does not log when X is rendered with an explicit `close` prop", () => {
      renderWithContext(
        <ModalHeader title="Test Title" closeLabel="Close" close={() => {}} />
      );

      expect(findCalls()).toHaveLength(0);
    });

    it("does not log when X is rendered with a context-provided close", () => {
      renderWithContext(<ModalHeader title="Test Title" closeLabel="Close" />, {
        close: () => {},
      });

      expect(findCalls()).toHaveLength(0);
    });

    it("does not log when `hideXButton` is set", () => {
      renderWithContext(
        <ModalHeader title="Test Title" closeLabel="Close" hideXButton />
      );

      expect(findCalls()).toHaveLength(0);
    });
  });
});
