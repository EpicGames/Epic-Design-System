import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import { themeVars } from "../theme/themeVars.css";
import { Accordion } from "./Accordion";
import { accordionConstruction } from "./accordionConstruction";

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

  it("eases only the header fill, on the large-surface hover timing", () => {
    render(<Accordion headerTitle="Title">Content</Accordion>);
    const header = getComputedStyle(screen.getByRole("button"));

    expect(header.transitionProperty).toBe("background-color");
    expect(header.transitionDuration).toBe(themeVars.animation.hover.lg);
    expect(header.transitionTimingFunction).toBe(
      themeVars.animation.easing.easeInOutQuad
    );
  });
});

describe("accordionConstruction conformance", () => {
  it.each([
    { size: "sm", variant: "solid" },
    { size: "md", variant: "solid" },
    { size: "lg", variant: "solid" },
    { size: "sm", variant: "ghost" },
    { size: "md", variant: "ghost" },
    { size: "lg", variant: "ghost" },
  ] as const)(
    "matches the root class for size=$size variant=$variant",
    ({ size, variant }) => {
      const { container } = render(
        <Accordion headerTitle="Title" size={size} variant={variant}>
          Content
        </Accordion>
      );
      // eslint-disable-next-line testing-library/no-node-access
      expect(container.firstElementChild).toHaveAttribute(
        "class",
        accordionConstruction.root({ size, variant })
      );
    }
  );

  it("matches the root class when disabled", () => {
    const { container } = render(
      <Accordion headerTitle="Title" disabled>
        Content
      </Accordion>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      accordionConstruction.root({ disabled: true })
    );
  });

  it("matches the header, header button, and header text classes", () => {
    render(<Accordion headerTitle="Title">Content</Accordion>);
    expect(screen.getByRole("heading", { level: 3 })).toHaveAttribute(
      "class",
      accordionConstruction.header
    );
    expect(screen.getByRole("button")).toHaveAttribute(
      "class",
      accordionConstruction.headerButton
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(screen.getByText("Title").parentElement).toHaveAttribute(
      "class",
      accordionConstruction.headerText()
    );
  });

  it.each(["sm", "md", "lg"] as const)(
    "matches the header text class for size=%s",
    size => {
      render(
        <Accordion headerTitle="Title" size={size}>
          Content
        </Accordion>
      );
      // eslint-disable-next-line testing-library/no-node-access
      expect(screen.getByText("Title").parentElement).toHaveAttribute(
        "class",
        accordionConstruction.headerText({ size })
      );
    }
  );

  it("matches the chevron icon class before and after expanding", async () => {
    const { container } = render(
      <Accordion headerTitle="Title">Content</Accordion>
    );
    // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
    const icon = container.querySelector("svg") as SVGElement;
    expect(icon).toHaveAttribute("class", accordionConstruction.chevronIcon());
    await userEvent.click(screen.getByRole("button"));
    expect(icon).toHaveAttribute(
      "class",
      accordionConstruction.chevronIcon({ expanded: true })
    );
  });

  it("matches the content region's class, and its inert state, before and after expanding", async () => {
    render(<Accordion headerTitle="Title">Content</Accordion>);
    const region = screen.getByRole("region", { hidden: true });
    expect(region).toHaveAttribute("class", accordionConstruction.content());
    // eslint-disable-next-line testing-library/no-node-access
    expect(region.parentElement).toHaveAttribute("inert");
    await userEvent.click(screen.getByRole("button"));
    expect(region).toHaveAttribute(
      "class",
      accordionConstruction.content({ expanded: true })
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(region.parentElement).not.toHaveAttribute("inert");
  });
});
