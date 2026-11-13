import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Snackbar from "@epicgames/eds-react/Snackbar";
import XMarkCircleFilledIcon from "@epicgames/eds-react/icons/XMarkCircleFilledIcon";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import { commonTests } from "../../../../tests/common-test-utils";
import { EDSProvider } from "../EDSProvider";
import { buildContainerProps } from "../Modal/utils/buildContainerProps";
import { lowDensityThemeClass } from "../theme";
import { SnackbarProvider, useSnackbar } from "./index";

// Extract the canonical `d` path data for an icon component so icon assertions
// compare against the shipped glyph rather than a hardcoded (and rot-prone)
// path string.
const iconPathData = (Icon: React.ElementType): string => {
  const { container, unmount } = render(<Icon />);
  // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
  const d = container.querySelector("path")?.getAttribute("d") ?? "";
  unmount();
  return d;
};

describe("<Snackbar />", () => {
  commonTests(<Snackbar message="test" title="test" closeLabel="Close" />, {
    useProviders: true,
    noRootRefTest: true, // The provider wraps the component with two containers so this test won't work.
    axe: {
      rules: {
        // https://github.com/radix-ui/primitives/issues/3190
        "aria-allowed-role": { enabled: false },
        list: { enabled: false },
      },
    },
  });
});

const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <EDSProvider themeClass={lowDensityThemeClass}>
    <SnackbarProvider>{children}</SnackbarProvider>
  </EDSProvider>
);

describe("Snackbar status variants", () => {
  it("renders with title", () => {
    render(<Snackbar message="Body" title="Title" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Body")).toBeInTheDocument();
  });

  it("renders without title", () => {
    render(<Snackbar message="Body" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.queryByText("Title")).not.toBeInTheDocument();
  });

  // Each status value routes through the `innerContainer` recipe, so the
  // className differs per status. Render neutral as a reference and assert
  // that each non-neutral status produces a distinct inner-container class.
  it.each(["success", "warning", "critical"] as const)(
    "applies a distinct inner-container class for status=%s",
    status => {
      const { unmount } = render(
        <Snackbar message="Baseline" closeLabel="Close" />,
        { wrapper: Wrapper }
      );

      const neutralClass =
        screen.getByTestId("eds-snackbar").firstElementChild?.className ?? "";
      unmount();

      render(<Snackbar message={status} status={status} closeLabel="Close" />, {
        wrapper: Wrapper,
      });
      const statusClass =
        screen.getByTestId("eds-snackbar").firstElementChild?.className ?? "";

      expect(statusClass).not.toBe(neutralClass);
      expect(screen.getByText(status)).toBeInTheDocument();
    }
  );

  it("renders critical status with the X-in-circle icon, not the triangle", () => {
    const xMarkPath = iconPathData(XMarkCircleFilledIcon);
    const trianglePath = iconPathData(ExclamationTriangleFilledIcon);

    render(
      <Snackbar message="Critical" status="critical" closeLabel="Close" />,
      { wrapper: Wrapper }
    );

    /* eslint-disable testing-library/no-node-access */
    const iconEl = screen
      .getByTestId("eds-snackbar")
      .querySelector("svg[data-eds-icon] path");
    /* eslint-enable testing-library/no-node-access */
    const renderedPath = iconEl?.getAttribute("d");

    expect(renderedPath).toBeTruthy();
    expect(renderedPath).toBe(xMarkPath);
    expect(renderedPath).not.toBe(trianglePath);
  });
});

describe("Snackbar icon prop", () => {
  it("logs error when icon is used with non-neutral status", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <Snackbar
        message="Test"
        status="success"
        icon={<span data-testid="custom-icon" />}
        closeLabel="Close"
      />,
      { wrapper: Wrapper }
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "Snackbar:",
      expect.arrayContaining([
        expect.stringContaining("`icon` prop is ignored if `status` is"),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("renders custom icon for neutral status", () => {
    render(
      <Snackbar
        message="Test"
        status="neutral"
        icon={<span data-testid="custom-icon" />}
        closeLabel="Close"
      />,
      { wrapper: Wrapper }
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });
});

describe("Snackbar close button", () => {
  it("renders close button by default", () => {
    render(<Snackbar message="Test" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    expect(screen.getByLabelText("Close")).toBeInTheDocument();
  });

  it("hides close button when hideXButton is true", () => {
    render(<Snackbar message="Test" hideXButton closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    expect(screen.queryByLabelText("Close")).not.toBeInTheDocument();
  });

  it("logs error when no closeLabel and hideXButton is false", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(<Snackbar message="Test" />, { wrapper: Wrapper });
    expect(consoleSpy).toHaveBeenCalledWith(
      "Snackbar:",
      expect.arrayContaining([
        expect.stringContaining(
          "Please set `closeLabel` prop for screen readers"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("Snackbar onOpenChange", () => {
  it("fires onOpenChange with id when the close button is clicked", () => {
    const onOpenChange = jest.fn();
    render(
      <Snackbar
        message="Test"
        id="test-snack"
        closeLabel="Close"
        onOpenChange={onOpenChange}
      />,
      { wrapper: Wrapper }
    );
    // fireEvent avoids jsdom's missing pointer-capture APIs that userEvent
    // requires for Radix Toast's close button.
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    // Radix fires onOpenChange(false) on close; Snackbar forwards the id.
    expect(onOpenChange).toHaveBeenCalledWith(false, "test-snack");
  });

  it("does not throw when closing without an onOpenChange prop", () => {
    render(<Snackbar message="Test" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    expect(() =>
      fireEvent.click(screen.getByRole("button", { name: "Close" }))
    ).not.toThrow();
  });
});

describe("Snackbar actions", () => {
  it("renders a single action link", () => {
    const MockLink = React.forwardRef<
      HTMLAnchorElement,
      { children?: React.ReactNode; href?: string }
    >(function MockLink(props, ref) {
      return (
        <a ref={ref} href={props.href}>
          {props.children}
        </a>
      );
    });
    render(
      <Snackbar
        message="Test"
        closeLabel="Close"
        actions={<MockLink href="#">Action</MockLink>}
      />,
      { wrapper: Wrapper }
    );
    expect(screen.getByText("Action")).toBeInTheDocument();
  });

  it("renders two action links", () => {
    const MockLink = React.forwardRef<
      HTMLAnchorElement,
      { children?: React.ReactNode; href?: string }
    >(function MockLink(props, ref) {
      return (
        <a ref={ref} href={props.href}>
          {props.children}
        </a>
      );
    });
    render(
      <Snackbar
        message="Test"
        closeLabel="Close"
        actions={[
          <MockLink key="1" href="#">
            Action 1
          </MockLink>,
          <MockLink key="2" href="#">
            Action 2
          </MockLink>,
        ]}
      />,
      { wrapper: Wrapper }
    );
    expect(screen.getByText("Action 1")).toBeInTheDocument();
    expect(screen.getByText("Action 2")).toBeInTheDocument();
  });
});

describe("Snackbar animation callbacks", () => {
  it("fires onAnimationEnd for every animationend event", () => {
    const onAnimationEnd = jest.fn();
    const onCloseAnimationEnd = jest.fn();
    render(
      <Snackbar
        message="Test"
        closeLabel="Close"
        onAnimationEnd={onAnimationEnd}
        onCloseAnimationEnd={onCloseAnimationEnd}
      />,
      { wrapper: Wrapper }
    );
    const snackbar = screen.getByTestId("eds-snackbar");
    // Any animation-end event reaches the generic handler; an unrelated
    // animationName must NOT reach the close-specific handler.
    fireEvent.animationEnd(snackbar, { animationName: "slide-in" });
    expect(onAnimationEnd).toHaveBeenCalled();
    expect(onCloseAnimationEnd).not.toHaveBeenCalled();
  });

  it("does not fire onCloseAnimationEnd when the handler is not provided", () => {
    const onAnimationEnd = jest.fn();
    render(
      <Snackbar
        message="Test"
        closeLabel="Close"
        onAnimationEnd={onAnimationEnd}
      />,
      { wrapper: Wrapper }
    );
    const snackbar = screen.getByTestId("eds-snackbar");
    // Without an onCloseAnimationEnd prop the component must not throw
    // when the close animation ends, the generic handler still fires.
    expect(() =>
      fireEvent.animationEnd(snackbar, { animationName: "shrink" })
    ).not.toThrow();
    expect(onAnimationEnd).toHaveBeenCalled();
  });
});

describe("SnackbarProvider viewport opts out of Modal interact-outside dismissal", () => {
  it("renders the viewport with data-prevent-modal-close='true'", () => {
    // The Modal's `shouldCloseOnInteractOutside` helper
    // (`buildContainerProps.ts`) treats any element carrying
    // `data-prevent-modal-close="true"` (or an ancestor thereof) as part of
    // the modal surface. Marking the snackbar viewport ensures a click on or
    // inside any snackbar fired from within an open dismissable modal does
    // not dismiss the modal.
    render(<Snackbar message="Test" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    // eslint-disable-next-line testing-library/no-node-access
    const viewport = document.querySelector(
      "[data-prevent-modal-close='true']"
    );
    expect(viewport).not.toBeNull();
    expect(viewport?.tagName).toBe("OL");
  });

  it("is recognised by the Modal close-on-interact-outside guard", () => {
    // This is an integration-style check against the real guard in
    // `buildContainerProps`: given a click target that happens to be the
    // snackbar viewport (or a snackbar inside it), the guard MUST report
    // "do not close" so the Modal stays open.
    render(<Snackbar message="Test" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    const containerProps = buildContainerProps({
      isOpen: true,
      isDismissable: true,
    });

    // eslint-disable-next-line testing-library/no-node-access
    const viewport = document.querySelector(
      "[data-prevent-modal-close='true']"
    );
    expect(viewport).not.toBeNull();
    expect(containerProps.shouldCloseOnInteractOutside(viewport!)).toBe(false);

    // A click on the snackbar pill (a descendant of the viewport) must
    // likewise be treated as "inside the modal".
    const pill = screen.getByTestId("eds-snackbar");
    expect(containerProps.shouldCloseOnInteractOutside(pill)).toBe(false);
  });

  it("does NOT shield arbitrary clicks outside the snackbar viewport", () => {
    // Guard against accidental over-broadening of the escape hatch: an
    // element that is neither inside the snackbar viewport nor inside the
    // modal surface MUST still be treated as "outside" and close the modal.
    render(<Snackbar message="Test" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    const containerProps = buildContainerProps({
      isOpen: true,
      isDismissable: true,
    });

    const outside = document.createElement("button");
    document.body.appendChild(outside);
    expect(containerProps.shouldCloseOnInteractOutside(outside)).toBe(true);
    document.body.removeChild(outside);
  });
});

describe("SnackbarProvider viewport stays interactive above an open Modal", () => {
  it("tags the viewport with data-react-aria-top-layer so a Modal's ariaHideOutside leaves it visible", () => {
    render(<Snackbar message="Saved" closeLabel="Close" />, {
      wrapper: Wrapper,
    });
    // eslint-disable-next-line testing-library/no-node-access
    const viewport = document.querySelector(
      "[data-prevent-modal-close='true']"
    );
    expect(viewport).not.toBeNull();
    expect(viewport).toHaveAttribute("data-react-aria-top-layer", "true");
  });
});

describe("Snackbar auto-dismiss timer lifecycle", () => {
  // A Snackbar auto-dismisses after `duration` ms. The dismissal is driven by a
  // `setTimeout` inside the underlying toast primitive whose callback reads
  // `document.activeElement` (to restore focus to the viewport). If that timer
  // is not cleared on unmount it fires against a torn-down environment, which is
  // how a consumer hit `ReferenceError: document is not defined`.
  //
  // `onOpenChange` is the observable proxy for "the queued callback ran": the
  // timer callback calls the toast's internal `onClose`, which is wired to
  // `setOpen(false)` and therefore to `onOpenChange(false, id)`. Asserting on it
  // keeps these tests about the Snackbar's own lifecycle guarantee rather than
  // about any particular headless implementation.

  // Fake timers are scoped to this block so the rest of the file keeps real timers.
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    // Drop anything still queued rather than running it, running a leaked timer
    // here would move the failure into an unrelated test.
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it("cancels its pending auto-dismiss timer when unmounted before duration elapses", () => {
    const onOpenChange = jest.fn();
    const { unmount } = render(
      <Snackbar
        message="Saved"
        id="leaky"
        closeLabel="Close"
        duration={5000}
        onOpenChange={onOpenChange}
      />,
      { wrapper: Wrapper }
    );

    expect(screen.getByText("Saved")).toBeInTheDocument();

    // Unmount well before the auto-dismiss fires.
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    act(() => {
      unmount();
    });

    // Nothing the Snackbar queued may survive the unmount.
    expect(jest.getTimerCount()).toBe(0);

    expect(() => {
      act(() => {
        jest.advanceTimersByTime(20000);
      });
    }).not.toThrow();

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("cancels every pending timer when the provider unmounts with several snackbars visible", () => {
    const spies = {
      short: jest.fn(),
      medium: jest.fn(),
      long: jest.fn(),
    };

    const { unmount } = render(
      <>
        <Snackbar
          message="Short"
          id="short"
          closeLabel="Close"
          duration={3000}
          onOpenChange={spies.short}
        />
        <Snackbar
          message="Medium"
          id="medium"
          closeLabel="Close"
          duration={6000}
          onOpenChange={spies.medium}
        />
        <Snackbar
          message="Long"
          id="long"
          closeLabel="Close"
          duration={9000}
          onOpenChange={spies.long}
        />
      </>,
      { wrapper: Wrapper }
    );

    // Partially elapse so the three have genuinely different remaining times.
    act(() => {
      jest.advanceTimersByTime(1500);
    });

    expect(screen.getByText("Short")).toBeInTheDocument();
    expect(screen.getByText("Medium")).toBeInTheDocument();
    expect(screen.getByText("Long")).toBeInTheDocument();

    // Unmounting the whole tree takes the SnackbarProvider with it.
    act(() => {
      unmount();
    });

    expect(jest.getTimerCount()).toBe(0);

    expect(() => {
      act(() => {
        jest.advanceTimersByTime(30000);
      });
    }).not.toThrow();

    // Every pending timer must be cancelled, not just the most recent one.
    expect(spies.short).not.toHaveBeenCalled();
    expect(spies.medium).not.toHaveBeenCalled();
    expect(spies.long).not.toHaveBeenCalled();
  });

  it("still auto-dismisses while the tree stays mounted", () => {
    // Positive control: proves the two tests above are not passing vacuously
    // because the timer never started in the first place.
    const onOpenChange = jest.fn();
    render(
      <Snackbar
        message="Auto dismissed"
        id="auto"
        closeLabel="Close"
        duration={5000}
        onOpenChange={onOpenChange}
      />,
      { wrapper: Wrapper }
    );

    expect(screen.getByText("Auto dismissed")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(6000);
    });

    expect(onOpenChange).toHaveBeenCalledWith(false, "auto");
    expect(screen.queryByText("Auto dismissed")).not.toBeInTheDocument();
  });
});

describe("SnackbarProvider dispatchers", () => {
  const TestDispatcher: React.FC<{
    method: "neutral" | "success" | "warning" | "critical";
  }> = ({ method }) => {
    const snackbar = useSnackbar();
    return (
      <button
        type="button"
        onClick={() =>
          snackbar[method]({
            message: `${method} message`,
            closeLabel: "Close",
          })
        }
      >
        Trigger
      </button>
    );
  };

  it.each(["neutral", "success", "warning", "critical"] as const)(
    "dispatches %s snackbar",
    async status => {
      render(<TestDispatcher method={status} />, { wrapper: Wrapper });
      await userEvent.click(screen.getByText("Trigger"));
      expect(screen.getByText(`${status} message`)).toBeInTheDocument();
    }
  );
});

// Radix Toast registers its viewport in a transition, so a snackbar shown
// during the first render gets its content one commit late. jsdom has no
// layout, so the content height is stubbed and the tests assert the root's
// inline height, which must reflect it however late the content appears.
describe("Snackbar content height on first render", () => {
  const CONTENT_HEIGHT = 106;
  const expectedHeight = `${CONTENT_HEIGHT + 16}px`; // content + stacking gap

  let rectSpy: jest.SpyInstance;
  beforeEach(() => {
    rectSpy = jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockReturnValue({
        height: CONTENT_HEIGHT,
        width: 300,
        top: 0,
        left: 0,
        bottom: CONTENT_HEIGHT,
        right: 300,
        x: 0,
        y: 0,
        toJSON: () => ({}),
      });
  });
  afterEach(() => {
    rectSpy.mockRestore();
  });

  it("lays out a snackbar dispatched with useSnackbar() from a mount effect", async () => {
    const DispatchOnMount = () => {
      const snackbar = useSnackbar();
      React.useEffect(() => {
        snackbar.warning({
          title: "Warning!",
          message: "Shown on mount",
          closeLabel: "Close",
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, []);
      return null;
    };

    render(<DispatchOnMount />, { wrapper: Wrapper });

    const snackbar = await screen.findByTestId("eds-snackbar");
    expect(snackbar).toHaveStyle({ height: expectedHeight });
  });

  it("lays out a declarative Snackbar rendered from state set in a mount effect", async () => {
    const RenderAfterMount = () => {
      const [open, setOpen] = React.useState(false);
      React.useEffect(() => setOpen(true), []);
      return open ? (
        <Snackbar message="Shown on mount" title="Info" closeLabel="Close" />
      ) : null;
    };

    render(<RenderAfterMount />, { wrapper: Wrapper });

    const snackbar = await screen.findByTestId("eds-snackbar");
    expect(snackbar).toHaveStyle({ height: expectedHeight });
  });

  it("lays out a snackbar dispatched after the page has settled", async () => {
    const DispatchOnClick = () => {
      const snackbar = useSnackbar();
      return (
        <button
          type="button"
          onClick={() =>
            snackbar.warning({ message: "Shown on click", closeLabel: "Close" })
          }
        >
          Trigger
        </button>
      );
    };

    render(<DispatchOnClick />, { wrapper: Wrapper });
    await userEvent.click(screen.getByText("Trigger"));

    const snackbar = await screen.findByTestId("eds-snackbar");
    expect(snackbar).toHaveStyle({ height: expectedHeight });
  });
});
