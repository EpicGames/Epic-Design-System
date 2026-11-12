import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TableMessage } from "./TableMessage";

// Mock icon component for testing
const MockIcon = () => <svg data-testid="mock-icon" />;

describe("TableMessage", () => {
  it("renders with title only", () => {
    render(<TableMessage title="No data found" />);
    expect(screen.getByText("No data found")).toBeInTheDocument();
  });

  it("renders with description only", () => {
    render(<TableMessage description="Try adjusting your filters" />);
    expect(screen.getByText("Try adjusting your filters")).toBeInTheDocument();
  });

  it("renders with both title and description", () => {
    render(
      <TableMessage
        title="No data found"
        description="Try adjusting your filters"
      />
    );
    expect(screen.getByText("No data found")).toBeInTheDocument();
    expect(screen.getByText("Try adjusting your filters")).toBeInTheDocument();
  });

  it("renders with icon when not loading", () => {
    render(<TableMessage icon={MockIcon} title="Empty" />);
    expect(screen.getByTestId("mock-icon")).toBeInTheDocument();
  });

  it("does not render icon when loading", () => {
    render(
      <TableMessage
        icon={MockIcon}
        loading
        loadingLabel="Loading data"
        title="Empty"
      />
    );
    expect(screen.queryByTestId("mock-icon")).not.toBeInTheDocument();
  });

  it("renders loading indicator when loading", () => {
    render(<TableMessage loading loadingLabel="Loading data" />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("renders button when button prop is provided", async () => {
    const onClick = jest.fn();
    render(<TableMessage title="Error" button={{ label: "Retry", onClick }} />);
    const button = screen.getByRole("button", { name: "Retry" });
    expect(button).toBeInTheDocument();

    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not render button when button has no label", () => {
    render(<TableMessage title="Error" button={undefined} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders with icon and iconIllustrationProps", () => {
    render(
      <TableMessage
        icon={MockIcon}
        iconIllustrationProps={{ className: "custom-icon" }}
        title="Info"
      />
    );
    expect(screen.getByTestId("mock-icon")).toBeInTheDocument();
  });

  it("renders an empty TableMessage without crashing", () => {
    // With no props there is no title, message, or icon — the component
    // should still mount. Asserting .not.toThrow() + an empty textContent
    // is stronger than firstChild (which is trivially present).
    expect(() => render(<TableMessage />)).not.toThrow();

    expect(document.body.firstChild?.textContent ?? "").toBe("");
  });
});
