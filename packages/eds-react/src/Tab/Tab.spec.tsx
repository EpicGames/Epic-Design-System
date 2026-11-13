import React, { Suspense } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Icon } from "../Icon";
import { Tab } from "./Tab";
import { tabConstruction } from "./tabConstruction";

function renderWithSuspense(ui: React.ReactElement) {
  return render(<Suspense fallback={null}>{ui}</Suspense>);
}

describe("Tab branch coverage", () => {
  it("renders with label", () => {
    render(<Tab label="My Tab" />);
    expect(screen.getByText("My Tab")).toBeInTheDocument();
  });

  it("renders with icon", () => {
    render(<Tab label="Tab" icon={<Icon data-testid="tab-icon" />} />);
    expect(screen.getByTestId("tab-icon")).toBeInTheDocument();
  });

  it("shows tooltip content on hover when tooltip prop is provided", async () => {
    const user = userEvent.setup();
    renderWithSuspense(<Tab label="Tab With Tooltip" tooltip="Tooltip text" />);
    const tab = await screen.findByText("Tab With Tooltip");
    // Hover the tab to surface the tooltip; the tooltip content is what
    // proves the `tooltip` prop is wired, not merely the label presence.
    await user.hover(tab);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Tooltip text"
    );
  });

  it("renders with disabled state", () => {
    render(<Tab label="Disabled Tab" disabled />);
    // eslint-disable-next-line testing-library/no-node-access
    const tab = screen.getByText("Disabled Tab").closest("button");
    expect(tab).toHaveAttribute("aria-disabled", "true");
    expect(tab).toHaveAttribute("tabIndex", "-1");
  });

  it("renders as custom element with as prop", () => {
    render(<Tab label="Link Tab" as="a" />);
    // eslint-disable-next-line testing-library/no-node-access
    const tab = screen.getByText("Link Tab").closest("a");
    expect(tab).toBeInTheDocument();
  });

  it("sets role=tab when content prop is not provided", () => {
    render(<Tab label="No Content" />);
    const tab = screen.getByRole("tab", { name: "No Content" });
    expect(tab).toBeInTheDocument();
  });

  it("does not set role=tab when content prop is provided", () => {
    render(<Tab label="Has Content" content={<div>Panel</div>} />);
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
  });

  it("renders a tooltip with the provided content on hover when tooltipProps are passed", async () => {
    const user = userEvent.setup();
    renderWithSuspense(
      <Tab
        label="Tooltip Tab"
        tooltip="Help text"
        tooltipProps={{ placement: "bottom" }}
      />
    );
    await user.hover(await screen.findByText("Tooltip Tab"));
    // The tooltip opens with the configured content, confirming the
    // Tooltip wrapper and its props path is wired, not just that the
    // label rendered.
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Help text");
  });

  it("does not surface the tooltip when the tab is disabled", async () => {
    const user = userEvent.setup();
    renderWithSuspense(
      <Tab label="Disabled Tooltip Tab" tooltip="Info" disabled />
    );
    // Hover reaches the tab, but a disabled `Tooltip` renders its children
    // without mounting the trigger, so there is nothing to open.
    await user.hover(await screen.findByText("Disabled Tooltip Tab"));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});

describe("tabConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;

  it.each(sizes)("matches the rendered root for size=%s", size => {
    render(<Tab label="Tab" _size={size} />);
    expect(screen.getByRole("tab")).toHaveAttribute(
      "class",
      tabConstruction.root({ size })
    );
  });

  it("matches the rendered root when selected", () => {
    render(<Tab label="Tab" _selected />);
    expect(screen.getByRole("tab")).toHaveAttribute(
      "class",
      tabConstruction.root({ selected: true })
    );
  });

  it("matches the icon class", () => {
    render(<Tab label="Tab" icon={<Icon data-testid="tab-icon" />} />);
    expect(screen.getByTestId("tab-icon")).toHaveAttribute(
      "class",
      tabConstruction.icon()
    );
  });
});
