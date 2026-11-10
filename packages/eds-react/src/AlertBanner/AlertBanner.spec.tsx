import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AlertBanner from "@epicgames/eds-react/AlertBanner";
import XMarkCircleFilledIcon from "@epicgames/eds-react/icons/XMarkCircleFilledIcon";
import ExclamationTriangleFilledIcon from "@epicgames/eds-react/icons/ExclamationTriangleFilledIcon";
import { commonTests } from "../../../../tests/common-test-utils";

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

commonTests(
  <AlertBanner message="Alert message" isDismissable closeLabel="Close alert" />
);

it("applies className to the parent element", () => {
  const testClassName = "testClassName";
  const { container } = render(
    <AlertBanner message="Alert message" className={testClassName} />
  );
  // eslint-disable-next-line testing-library/no-node-access
  expect((container.firstChild as HTMLElement)?.classList).toContain(
    testClassName
  );
});

it("acts sticky (at top)", () => {
  render(<AlertBanner message="Alert message" sticky status="warning" />);
  expect(screen.getByRole("alert")).toHaveStyle("inset-block-start: 0");
});

it("calls onClose when close button is clicked", async () => {
  const onClose = jest.fn();
  const closeLabel = "Close alert";
  render(
    <AlertBanner
      message="Alert message"
      isDismissable
      onClose={onClose}
      closeLabel={closeLabel}
    />
  );
  await userEvent.click(screen.getByLabelText(closeLabel));
  expect(onClose).toHaveBeenCalledTimes(1);
});

describe("AlertBanner status variants", () => {
  it("renders informational status with role=status", () => {
    render(<AlertBanner message="Info" status="informational" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders success status with role=status", () => {
    render(<AlertBanner message="Success" status="success" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders warning status with role=alert", () => {
    render(<AlertBanner message="Warning" status="warning" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders critical status with role=alert", () => {
    render(<AlertBanner message="Critical" status="critical" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders neutral status with role=status", () => {
    render(<AlertBanner message="Neutral" status="neutral" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders critical status with the X-in-circle icon, not the triangle", () => {
    const xMarkPath = iconPathData(XMarkCircleFilledIcon);
    const trianglePath = iconPathData(ExclamationTriangleFilledIcon);

    const { container } = render(
      <AlertBanner message="Critical" status="critical" />
    );

    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const iconEl = container.querySelector("svg[data-eds-icon] path");
    const renderedPath = iconEl?.getAttribute("d");

    expect(renderedPath).toBeTruthy();
    expect(renderedPath).toBe(xMarkPath);
    expect(renderedPath).not.toBe(trianglePath);
  });
});

describe("AlertBanner content", () => {
  it("renders link when provided", () => {
    render(
      <AlertBanner
        message="Alert message"
        link={<a href="https://example.com">Learn more</a>}
      />
    );
    expect(screen.getByText("Learn more")).toBeInTheDocument();
  });

  it("renders without link", () => {
    render(<AlertBanner message="Alert message" />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("does not render close button when not dismissable", () => {
    render(<AlertBanner message="Alert message" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});

describe("AlertBanner neutral with icon", () => {
  it("renders custom icon for neutral status", () => {
    const CustomIcon = () => (
      <svg data-testid="custom-icon" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
      </svg>
    );
    render(
      <AlertBanner
        message="Neutral message"
        status="neutral"
        icon={<CustomIcon />}
      />
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders neutral status without icon (null)", () => {
    render(<AlertBanner message="Neutral no icon" status="neutral" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("applies iconColor for neutral status", () => {
    const CustomIcon = () => (
      <svg data-testid="icon-color" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
      </svg>
    );
    render(
      <AlertBanner
        message="With color"
        status="neutral"
        icon={<CustomIcon />}
        iconColor="informational"
      />
    );
    expect(screen.getByTestId("icon-color")).toBeInTheDocument();
  });
});

describe("AlertBanner validation warnings", () => {
  it("logs error when icon is used with non-neutral status", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    const CustomIcon = () => <svg viewBox="0 0 24 24" />;
    render(
      <AlertBanner
        message="Invalid icon usage"
        status="critical"
        icon={<CustomIcon />}
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "AlertBanner:",
      expect.arrayContaining([
        expect.stringContaining(
          "Use of `icon` prop is only valid for `neutral` banner"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("logs error when iconColor is used with non-neutral status", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <AlertBanner
        message="Invalid iconColor"
        status="warning"
        iconColor="informational"
      />
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "AlertBanner:",
      expect.arrayContaining([
        expect.stringContaining(
          "Use of `iconColor` prop is only valid for `neutral` banner"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("logs error when isDismissable without closeLabel or onClose", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(<AlertBanner message="Missing close props" isDismissable />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "AlertBanner:",
      expect.arrayContaining([
        expect.stringContaining("Please provide `closeLabel` and `onClose`"),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("AlertBanner polymorphic", () => {
  it("renders as a section element", () => {
    render(
      <AlertBanner
        as="section"
        message="Section banner"
        status="informational"
      />
    );
    const banner = screen.getByRole("status");
    expect(banner.tagName).toBe("SECTION");
  });
});
