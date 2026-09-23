import React from "react";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../tests/common-test-utils";
import { AccordionAdvanced } from "./AccordionAdvanced";

commonTests(<AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>);

const harness = {
  get button() {
    return screen.getByRole("button");
  },
  get region() {
    return screen.queryByRole("region");
  },
};

describe("expand/collapse", () => {
  it("is collapsed by default", () => {
    render(<AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>);
    expect(harness.button).toHaveAttribute("aria-expanded", "false");
    expect(harness.region).not.toBeInTheDocument();
  });

  it("starts expanded when defaultExpanded={true}", () => {
    render(
      <AccordionAdvanced headerTitle="Title" defaultExpanded>
        Content
      </AccordionAdvanced>
    );
    expect(harness.button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("expands on button click", async () => {
    render(<AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>);
    expect(harness.button).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(harness.button);
    expect(harness.button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("collapses on second click", async () => {
    render(
      <AccordionAdvanced headerTitle="Title" defaultExpanded>
        Content
      </AccordionAdvanced>
    );
    expect(harness.button).toHaveAttribute("aria-expanded", "true");

    await userEvent.click(harness.button);
    expect(harness.button).toHaveAttribute("aria-expanded", "false");
  });

  it("supports controlled expanded prop", () => {
    const { rerender } = render(
      <AccordionAdvanced headerTitle="Title" expanded={false}>
        Content
      </AccordionAdvanced>
    );
    expect(harness.button).toHaveAttribute("aria-expanded", "false");

    rerender(
      <AccordionAdvanced headerTitle="Title" expanded>
        Content
      </AccordionAdvanced>
    );
    expect(harness.button).toHaveAttribute("aria-expanded", "true");
  });

  it("calls onChange when toggled", async () => {
    const onChange = jest.fn();
    render(
      <AccordionAdvanced headerTitle="Title" onChange={onChange}>
        Content
      </AccordionAdvanced>
    );
    await userEvent.click(harness.button);
    expect(onChange).toHaveBeenCalledWith(true, expect.any(Object));
  });
});

describe("icon", () => {
  it("renders icon when provided", () => {
    render(
      <AccordionAdvanced
        headerTitle="Title"
        icon={<span data-testid="acc-icon" />}
      >
        Content
      </AccordionAdvanced>
    );
    expect(screen.getByTestId("acc-icon")).toBeInTheDocument();
  });

  it("does not render icon when not provided", () => {
    render(<AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>);
    expect(screen.queryByTestId("acc-icon")).not.toBeInTheDocument();
  });
});

describe("headerDescription", () => {
  it("renders header description when provided", () => {
    render(
      <AccordionAdvanced headerTitle="Title" headerDescription="Description">
        Content
      </AccordionAdvanced>
    );
    expect(screen.getByText("Description")).toBeInTheDocument();
  });

  it("does not render header description when not provided", () => {
    render(<AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>);
    expect(screen.queryByText("Description")).not.toBeInTheDocument();
  });

  it("sets aria-describedby when headerDescription is provided", () => {
    render(
      <AccordionAdvanced headerTitle="Title" headerDescription="Description">
        Content
      </AccordionAdvanced>
    );
    expect(harness.button).toHaveAttribute("aria-describedby");
  });

  it("does not set aria-describedby without headerDescription", () => {
    render(<AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>);
    expect(harness.button).not.toHaveAttribute("aria-describedby");
  });
});

describe("sizes", () => {
  it.each(["sm", "lg"] as const)(
    "applies a %s-size root className distinct from the default md",
    size => {
      const { container: sized, unmount } = render(
        <AccordionAdvanced headerTitle="Title" size={size}>
          Content
        </AccordionAdvanced>
      );
      // eslint-disable-next-line testing-library/no-node-access
      const sizedClass = (sized.firstChild as HTMLElement).className;
      unmount();
      const { container: md } = render(
        <AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>
      );
      // eslint-disable-next-line testing-library/no-node-access
      expect(sizedClass).not.toBe((md.firstChild as HTMLElement).className);
    }
  );
});

describe("variant", () => {
  it("applies a ghost-variant root className distinct from the default solid", () => {
    const { container: ghost, unmount } = render(
      <AccordionAdvanced headerTitle="Title" variant="ghost">
        Content
      </AccordionAdvanced>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const ghostClass = (ghost.firstChild as HTMLElement).className;
    unmount();
    const { container: solid } = render(
      <AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(ghostClass).not.toBe((solid.firstChild as HTMLElement).className);
  });
});

describe("disabled", () => {
  it("renders as disabled", () => {
    render(
      <AccordionAdvanced headerTitle="Title" disabled>
        Content
      </AccordionAdvanced>
    );
    expect(harness.button).toBeDisabled();
  });

  it("does not expand when disabled", async () => {
    render(
      <AccordionAdvanced headerTitle="Title" disabled>
        Content
      </AccordionAdvanced>
    );
    await userEvent.click(harness.button);
    expect(harness.button).toHaveAttribute("aria-expanded", "false");
  });
});

describe("headerAs", () => {
  it("renders header with h3 by default", () => {
    render(<AccordionAdvanced headerTitle="Title">Content</AccordionAdvanced>);
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  it("renders header with custom heading level", () => {
    render(
      <AccordionAdvanced headerTitle="Title" headerAs="h2">
        Content
      </AccordionAdvanced>
    );
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
  });
});
