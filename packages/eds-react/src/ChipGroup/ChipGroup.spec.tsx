import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Chip from "@epicgames/eds-react/Chip";
import ChipGroup from "@epicgames/eds-react/ChipGroup";
import { commonTests } from "../../../../tests/common-test-utils";

const template = (
  <ChipGroup>
    <Chip removeLabel="Remove Adventure" label="Adventure" />
    <Chip removeLabel="Remove Horror" label="Horror" />
    <Chip removeLabel="Remove Fantasy" label="Fantasy" />
  </ChipGroup>
);

commonTests(template);

describe("ChipGroup branch coverage", () => {
  it("calls onRemove with remaining values when a chip is removed", async () => {
    const onRemove = jest.fn();
    const user = userEvent.setup();

    render(
      <ChipGroup onRemove={onRemove}>
        <Chip
          value="adventure"
          removeLabel="Remove Adventure"
          label="Adventure"
        />
        <Chip value="horror" removeLabel="Remove Horror" label="Horror" />
        <Chip value="fantasy" removeLabel="Remove Fantasy" label="Fantasy" />
      </ChipGroup>
    );

    const removeButton = screen.getByLabelText("Remove Horror");
    await user.click(removeButton);

    expect(onRemove).toHaveBeenCalledWith(["adventure", "fantasy"]);
  });

  it("calls chip's own onRemove handler when provided", async () => {
    const chipOnRemove = jest.fn();
    const groupOnRemove = jest.fn();
    const user = userEvent.setup();

    render(
      <ChipGroup onRemove={groupOnRemove}>
        <Chip
          value="adventure"
          removeLabel="Remove Adventure"
          label="Adventure"
          onRemove={chipOnRemove}
        />
        <Chip value="horror" removeLabel="Remove Horror" label="Horror" />
      </ChipGroup>
    );

    const removeButton = screen.getByLabelText("Remove Adventure");
    await user.click(removeButton);

    expect(chipOnRemove).toHaveBeenCalled();
    expect(groupOnRemove).toHaveBeenCalledWith(["horror"]);
  });

  it("moves focus to the closest remaining chip's remove button after removal", async () => {
    const user = userEvent.setup();

    render(
      <ChipGroup>
        <Chip
          value="adventure"
          removeLabel="Remove Adventure"
          label="Adventure"
        />
        <Chip value="casual" removeLabel="Remove Casual" label="Casual" />
        <Chip value="fantasy" removeLabel="Remove Fantasy" label="Fantasy" />
      </ChipGroup>
    );

    await user.click(screen.getByLabelText("Remove Casual"));

    expect(screen.getByLabelText("Remove Fantasy")).toHaveFocus();
  });

  it("moves focus to the new last chip when the last chip is removed", async () => {
    const user = userEvent.setup();

    render(
      <ChipGroup>
        <Chip
          value="adventure"
          removeLabel="Remove Adventure"
          label="Adventure"
        />
        <Chip value="casual" removeLabel="Remove Casual" label="Casual" />
        <Chip value="fantasy" removeLabel="Remove Fantasy" label="Fantasy" />
      </ChipGroup>
    );

    await user.click(screen.getByLabelText("Remove Fantasy"));

    // There is no chip after the removed one, so focus clamps back to the
    // preceding chip rather than running off the end of the group.
    expect(screen.getByLabelText("Remove Casual")).toHaveFocus();
  });

  it("skips a disabled neighbour and focuses the closest enabled remove button", async () => {
    const user = userEvent.setup();

    render(
      <ChipGroup>
        <Chip
          value="adventure"
          removeLabel="Remove Adventure"
          label="Adventure"
        />
        <Chip value="casual" removeLabel="Remove Casual" label="Casual" />
        <Chip
          value="fantasy"
          removeLabel="Remove Fantasy"
          label="Fantasy"
          disabled
        />
      </ChipGroup>
    );

    await user.click(screen.getByLabelText("Remove Casual"));

    expect(screen.getByLabelText("Remove Adventure")).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("scans past several disabled chips to the next enabled remove button", async () => {
    const user = userEvent.setup();

    render(
      <ChipGroup>
        <Chip
          value="adventure"
          removeLabel="Remove Adventure"
          label="Adventure"
        />
        <Chip
          value="casual"
          removeLabel="Remove Casual"
          label="Casual"
          disabled
        />
        <Chip
          value="fantasy"
          removeLabel="Remove Fantasy"
          label="Fantasy"
          disabled
        />
        <Chip value="horror" removeLabel="Remove Horror" label="Horror" />
      </ChipGroup>
    );

    await user.click(screen.getByLabelText("Remove Adventure"));

    expect(screen.getByLabelText("Remove Horror")).toHaveFocus();
  });

  it("moves focus to the group root when every remaining chip is disabled", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <ChipGroup>
        <Chip
          value="adventure"
          removeLabel="Remove Adventure"
          label="Adventure"
        />
        <Chip
          value="casual"
          removeLabel="Remove Casual"
          label="Casual"
          disabled
        />
      </ChipGroup>
    );

    await user.click(screen.getByLabelText("Remove Adventure"));

    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("moves focus to the group root when the only chip is removed", async () => {
    const user = userEvent.setup();

    const { container } = render(
      <ChipGroup>
        <Chip value="adventure" removeLabel="Remove Adventure" label="Only" />
      </ChipGroup>
    );

    await user.click(screen.getByLabelText("Remove Adventure"));

    // Nothing enabled remains, so the group keeps the user's place in the
    // document instead of letting focus reset to <body>.
    // eslint-disable-next-line testing-library/no-node-access
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveFocus();
    expect(root).toHaveAttribute("tabindex", "-1");

    // The borrowed focusability is handed back, so the root never becomes a
    // tab stop.
    root.blur();
    expect(root).not.toHaveAttribute("tabindex");
  });

  it("does not throw when the removal unmounts the group", async () => {
    const user = userEvent.setup();

    const Controlled = () => {
      const [values, setValues] = React.useState(["adventure"]);
      if (!values.length) return null;
      return (
        <ChipGroup onRemove={setValues}>
          {values.map(value => (
            <Chip
              key={value}
              value={value}
              removeLabel={`Remove ${value}`}
              label={value}
            />
          ))}
        </ChipGroup>
      );
    };

    render(<Controlled />);

    await expect(
      user.click(screen.getByLabelText("Remove adventure"))
    ).resolves.not.toThrow();
    expect(screen.queryByLabelText("Remove adventure")).not.toBeInTheDocument();
  });

  it("passes disabled state to all chips", () => {
    render(
      <ChipGroup disabled>
        <Chip value="a" removeLabel="Remove A" label="A" />
        <Chip value="b" removeLabel="Remove B" label="B" />
      </ChipGroup>
    );
    // Two removable chips render two remove-buttons; with group disabled,
    // both buttons must be disabled. Assert count first so the forEach
    // cannot silently pass when no buttons render.
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(2);
    for (const button of buttons) {
      expect(button).toBeDisabled();
    }
  });

  it("passes size and emphasis so the child Chip className differs from defaults", () => {
    const { unmount } = render(
      <ChipGroup size="sm" emphasis="low">
        <Chip value="a" removeLabel="Remove A" label="A" />
      </ChipGroup>
    );
    // The Chip's outer root (which carries the size + emphasis recipe
    // classes) is the ChipGroup wrapper's first grandchild. Walk from the
    // label text to its closest element whose className contains the
    // `Chip_root` marker.
    const getChipRoot = () => {
      let el: HTMLElement | null = screen.getByText("A");
      while (el && !el.className.includes("Chip_root")) {
        // eslint-disable-next-line testing-library/no-node-access
        el = el.parentElement;
      }
      return el;
    };
    const customClass = getChipRoot()?.className ?? "";
    unmount();
    render(
      <ChipGroup>
        <Chip value="a" removeLabel="Remove A" label="A" />
      </ChipGroup>
    );
    const defClass = getChipRoot()?.className ?? "";
    expect(customClass).not.toBe("");
    expect(customClass).not.toBe(defClass);
  });

  it("logs error for non-Chip children", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing invalid children
      <ChipGroup>
        <div>Not a chip</div>
      </ChipGroup>
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "ChipGroup:",
      expect.arrayContaining([
        expect.stringContaining("ChipGroup only accepts Chip as children"),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("renders non-Chip children as-is and logs a validation warning", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing invalid children
      <ChipGroup>
        <span data-testid="not-chip">Custom</span>
        <Chip value="a" removeLabel="Remove A" label="A" />
      </ChipGroup>
    );
    expect(screen.getByTestId("not-chip")).toBeInTheDocument();
    // DevConsole forwards args as an array — flatten before matching.
    const errorText = consoleSpy.mock.calls.flat(2).join(" ");
    expect(errorText).toContain("Chip");
    expect(errorText).toContain("ChipGroup");
    consoleSpy.mockRestore();
  });
});
