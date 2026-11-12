import React from "react";
import { render, screen } from "@testing-library/react";
import AccordionGroup from "@epicgames/eds-react/AccordionGroup";
import { Accordion } from "@epicgames/eds-react/Accordion";
import { commonTests } from "../../../../tests/common-test-utils";
import { stackConstruction } from "../Stack/stackConstruction";
import { accordionGroupConstruction } from "./accordionGroupConstruction";

commonTests(
  <AccordionGroup>
    <Accordion headerTitle="Title">Stuff</Accordion>
    <Accordion headerTitle="Title">Stuff</Accordion>
  </AccordionGroup>
);

describe("AccordionGroup branch coverage", () => {
  it("applies outline variant with gap 0 by default", () => {
    render(
      <AccordionGroup variant="outline">
        <Accordion headerTitle="Title 1">Content 1</Accordion>
        <Accordion headerTitle="Title 2">Content 2</Accordion>
      </AccordionGroup>
    );
    expect(screen.getByText("Title 1")).toBeInTheDocument();
    expect(screen.getByText("Title 2")).toBeInTheDocument();
  });

  it("applies custom gap", () => {
    render(
      <AccordionGroup gap={24}>
        <Accordion headerTitle="Title">Content</Accordion>
      </AccordionGroup>
    );
    expect(screen.getByText("Title")).toBeInTheDocument();
  });

  it("applies disabled to all children", () => {
    render(
      <AccordionGroup disabled>
        <Accordion headerTitle="Title">Content</Accordion>
      </AccordionGroup>
    );
    // Accordion trigger should be disabled
    const trigger = screen.getByRole("button", { name: /Title/i });
    expect(trigger).toBeDisabled();
  });

  it("passes size to children so their root className differs from default md", () => {
    // AccordionGroup wraps children in a Stack. The Accordion root is the
    // Stack's firstChild. Compare that element's className between size=lg
    // and the default to prove the prop propagated to the child.
    const { container: lg, unmount } = render(
      <AccordionGroup size="lg">
        <Accordion headerTitle="Title">Content</Accordion>
      </AccordionGroup>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const lgChildRoot = lg.firstChild?.firstChild as HTMLElement | null;
    const lgClass = lgChildRoot?.className ?? "";
    unmount();

    const { container: def } = render(
      <AccordionGroup>
        <Accordion headerTitle="Title">Content</Accordion>
      </AccordionGroup>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const defChildRoot = def.firstChild?.firstChild as HTMLElement | null;
    const defClass = defChildRoot?.className ?? "";
    expect(lgClass).not.toBe("");
    expect(lgClass).not.toBe(defClass);
  });

  it("logs error for non-Accordion children", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      // @ts-expect-error Testing invalid children
      <AccordionGroup>
        <div>Not an accordion</div>
      </AccordionGroup>
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "AccordionGroup:",
      expect.arrayContaining([
        expect.stringContaining(
          "AccordionGroup only accepts Accordion as children"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });
});

describe("accordionGroupConstruction conformance", () => {
  it("matches the root class for the default variant, whose default gap is true", () => {
    // AccordionGroup applies no class of its own — accordionGroupConstruction.root
    // composes entirely from Stack. Default `variant` is "solid", which
    // resolves `gap` to 16 (truthy).
    const { container } = render(
      <AccordionGroup>
        <Accordion headerTitle="Title">Content</Accordion>
      </AccordionGroup>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      accordionGroupConstruction.root({ gap: true })
    );
  });

  it("matches the root class for variant='ghost', whose default gap is 0", () => {
    const { container } = render(
      <AccordionGroup variant="ghost">
        <Accordion headerTitle="Title">Content</Accordion>
      </AccordionGroup>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      accordionGroupConstruction.root({ gap: false })
    );
  });

  it("re-exports the same gap vars Stack does", () => {
    expect(accordionGroupConstruction.vars.gap).toBe(
      stackConstruction.vars.gap
    );
  });
});
