import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import { Accordion } from "./Accordion";

commonTests(<Accordion headerTitle="Title">Content</Accordion>);

describe("Accordion", () => {
  it("toggles expanded on click", async () => {
    render(<Accordion headerTitle="Title">Content</Accordion>);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  it("renders disabled", () => {
    render(
      <Accordion headerTitle="Title" disabled>
        Content
      </Accordion>
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("applies distinct root classNames for sm vs default size", () => {
    // The size variant is applied to the Accordion root wrapper via the
    // base styles.root recipe, not to the inner header button.
    const { container: sm, unmount } = render(
      <Accordion headerTitle="Title" size="sm">
        Content
      </Accordion>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const smClass = (sm.firstChild as HTMLElement).className;
    unmount();
    const { container: def } = render(
      <Accordion headerTitle="Title">Content</Accordion>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(smClass).not.toBe((def.firstChild as HTMLElement).className);
  });

  it("applies distinct root classNames for ghost vs default variant", () => {
    const { container: ghost, unmount } = render(
      <Accordion headerTitle="Title" variant="ghost">
        Content
      </Accordion>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const ghostClass = (ghost.firstChild as HTMLElement).className;
    unmount();
    const { container: def } = render(
      <Accordion headerTitle="Title">Content</Accordion>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(ghostClass).not.toBe((def.firstChild as HTMLElement).className);
  });
});
