import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Chip from "@epicgames/eds-react/Chip";
import { commonTests } from "../../../../tests/common-test-utils";

commonTests(<Chip removeLabel="Remove label" label="Label" />);

describe("Chip", () => {
  it("renders with icon", () => {
    render(
      <Chip
        label="Label"
        removeLabel="Remove"
        icon={<span data-testid="chip-icon" />}
      />
    );
    expect(screen.getByTestId("chip-icon")).toBeInTheDocument();
  });

  it("calls onRemove when remove button is clicked", async () => {
    const onRemove = jest.fn();
    render(<Chip label="Label" removeLabel="Remove" onRemove={onRemove} />);
    await userEvent.click(screen.getByLabelText("Remove"));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("marks the chip as disabled", () => {
    render(<Chip label="Label" removeLabel="Remove" disabled />);
    expect(screen.getByRole("button", { name: /remove/i })).toBeDisabled();
  });

  it("applies distinct classNames for sm vs lg size", () => {
    const { container: sm, unmount } = render(
      <Chip label="Label" removeLabel="Remove" size="sm" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const smClass = (sm.firstChild as HTMLElement).className;
    unmount();
    const { container: lg } = render(
      <Chip label="Label" removeLabel="Remove" size="lg" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(smClass).not.toBe((lg.firstChild as HTMLElement).className);
  });

  it("applies a distinct className for high emphasis", () => {
    const { container: high, unmount } = render(
      <Chip label="Label" removeLabel="Remove" emphasis="high" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const highClass = (high.firstChild as HTMLElement).className;
    unmount();
    const { container: def } = render(
      <Chip label="Label" removeLabel="Remove" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(highClass).not.toBe((def.firstChild as HTMLElement).className);
  });
});
