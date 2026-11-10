import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Tooltip from "@epicgames/eds-react/Tooltip";
import { commonTests } from "../../../../tests/common-test-utils";
import { tooltipConstruction } from "./tooltipConstruction";

commonTests(
  <Tooltip delayDuration={0} skipDelayDuration={0} label="Label">
    <button type="button">Trigger</button>
  </Tooltip>,
  {
    play: () => userEvent.hover(screen.getByRole("button")),
    noRootRefTest: true,
  }
);

describe("Data attribute informs if a component is wrapped in a tooltip", () => {
  const CustomComponent = ({
    "data-tooltip-trigger": tooltipTrigger,
  }: {
    "data-tooltip-trigger"?: boolean;
  }) => {
    return <>{tooltipTrigger && "wrapped"}</>;
  };

  it("if wrapped", () => {
    render(
      <Tooltip delayDuration={0} label="test">
        <CustomComponent />
      </Tooltip>
    );
    expect(screen.getByText("wrapped")).toBeInTheDocument();
  });

  it("but not when component is not wrapped", () => {
    render(<CustomComponent />);
    expect(screen.queryByText("wrapped")).not.toBeInTheDocument();
  });
});

describe("accessible description chain", () => {
  // `@radix-ui/react-tooltip` 1.2.13 restructured the content: `role="tooltip"`
  // and the `aria-describedby` target moved off an always-rendered hidden span
  // onto the visible content element, and the label stopped being rendered
  // twice. Both are consumer-visible, so lock them here.
  it("exposes the tooltip label as the trigger's accessible description", async () => {
    render(
      <Tooltip delayDuration={0} skipDelayDuration={0} label="Saves your work">
        <button type="button">Save</button>
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "Save" });

    await userEvent.hover(trigger);

    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-describedby", expect.any(String))
    );

    const describedBy = trigger.getAttribute("aria-describedby")!;
    // eslint-disable-next-line testing-library/no-node-access
    const description = document.getElementById(describedBy);
    expect(description).not.toBeNull();
    expect(description).toHaveTextContent("Saves your work");
  });

  it("renders the label once, not twice", async () => {
    render(
      <Tooltip delayDuration={0} skipDelayDuration={0} label="Saves your work">
        <button type="button">Save</button>
      </Tooltip>
    );
    await userEvent.hover(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(screen.getAllByText("Saves your work")).toHaveLength(1)
    );
  });
});

it("Should render no tooltip if disabled prop value is true", async () => {
  render(
    <Tooltip delayDuration={0} label="A simple button" disabled>
      <button type="button">Click me</button>
    </Tooltip>
  );
  await userEvent.hover(screen.getByRole("button"));
  expect(screen.queryByText("A simple button")).not.toBeInTheDocument();
});

it("Should call onOpenChange when the tooltip opens and closes", async () => {
  const onOpenChange = jest.fn();
  render(
    <Tooltip
      delayDuration={0}
      skipDelayDuration={0}
      label="A simple button"
      onOpenChange={onOpenChange}
    >
      <button type="button">Click me</button>
    </Tooltip>
  );
  const trigger = screen.getByRole("button");

  await userEvent.hover(trigger);
  await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(true));

  // Escape rather than unhover: Radix keeps the tooltip open while the pointer
  // is inside the hoverable-content grace area, which never resolves in jsdom.
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(false));
});

it("Should not call onOpenChange if disabled prop value is true", async () => {
  const onOpenChange = jest.fn();
  render(
    <Tooltip
      delayDuration={0}
      label="A simple button"
      disabled
      onOpenChange={onOpenChange}
    >
      <button type="button">Click me</button>
    </Tooltip>
  );
  await userEvent.hover(screen.getByRole("button"));
  expect(onOpenChange).not.toHaveBeenCalled();
});

describe("tooltipConstruction conformance", () => {
  it("matches the rendered content and arrow", async () => {
    render(
      <Tooltip delayDuration={0} skipDelayDuration={0} label="Label">
        <button type="button">Trigger</button>
      </Tooltip>
    );
    await userEvent.hover(screen.getByRole("button"));

    const content = screen.getByRole("tooltip");
    expect(content).toHaveAttribute("class", tooltipConstruction.content);

    /* eslint-disable testing-library/no-node-access */
    const arrow = content.querySelector("svg");
    expect(arrow).toHaveAttribute("class", tooltipConstruction.arrow);
    /* eslint-enable testing-library/no-node-access */
  });
});
