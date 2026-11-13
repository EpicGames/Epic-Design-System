import React from "react";
import { render, screen } from "@testing-library/react";
import Stack from "@epicgames/eds-react/Stack";
import { commonTests } from "../../../../tests/common-test-utils";
import { stackConstruction } from "./stackConstruction";
import { stackClasses } from "./stackClasses.css";

const children = <p>First paragraph</p>;

commonTests(
  <Stack>
    <div>1</div>
    <div>2</div>
  </Stack>
);

describe("default element", () => {
  it("defaults to div", () => {
    render(<Stack data-testid="test-stack">{children}</Stack>);
    const stackEl = screen.getByTestId("test-stack");
    expect(stackEl.nodeName).toBe("DIV");
  });
});

describe("default gap", () => {
  // TODO(eds-web): Uncomment test when we know how to test with css vars
  // eslint-disable-next-line jest/no-commented-out-tests
  // it("defaults to 4", () => {
  //   render(<Stack data-testid="test-stack">{children}</Stack>);
  //   const stackEl = screen.getByTestId("test-stack");
  //   expect(stackEl).toHaveStyle("gap: var(--size-dimension-4-px");
  // });
  it("can be overridden", () => {
    render(
      <Stack data-testid="test-stack" style={{ gap: "19px" }}>
        {children}
      </Stack>
    );
    const stackEl = screen.getByTestId("test-stack");
    expect(stackEl).toHaveStyle("gap: 19px");
  });
});

describe("gap variants", () => {
  it("renders with rowGap and applies a different class than default", () => {
    const { container: rowGapContainer } = render(
      <Stack rowGap={8}>{children}</Stack>
    );
    const { container: defaultContainer } = render(<Stack>{children}</Stack>);
    // eslint-disable-next-line testing-library/no-node-access
    const rowGapRoot = rowGapContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(rowGapRoot).toBeInTheDocument();
    expect(rowGapRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders with columnGap and applies a different class than default", () => {
    const { container: columnGapContainer } = render(
      <Stack columnGap={8}>{children}</Stack>
    );
    const { container: defaultContainer } = render(<Stack>{children}</Stack>);
    // eslint-disable-next-line testing-library/no-node-access
    const columnGapRoot = columnGapContainer.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(columnGapRoot).toBeInTheDocument();
    expect(columnGapRoot.className).not.toBe(defaultRoot.className);
  });

  it("renders with gap=0 and applies a different class than default", () => {
    const { container: gap0Container } = render(
      <Stack gap={0}>{children}</Stack>
    );
    const { container: defaultContainer } = render(<Stack>{children}</Stack>);
    // eslint-disable-next-line testing-library/no-node-access
    const gap0Root = gap0Container.firstChild as HTMLElement;
    // eslint-disable-next-line testing-library/no-node-access
    const defaultRoot = defaultContainer.firstChild as HTMLElement;
    expect(gap0Root).toBeInTheDocument();
    expect(gap0Root.className).not.toBe(defaultRoot.className);
  });
});

describe("stackConstruction conformance", () => {
  it("matches the rendered root for the default props", () => {
    const { container } = render(<Stack>{children}</Stack>);
    // eslint-disable-next-line testing-library/no-node-access
    const stackEl = container.firstChild as HTMLElement;
    expect(stackEl).toHaveAttribute("class", stackConstruction.root());
  });

  it("matches the rendered root for direction, align, justify, and noWrap", () => {
    const { container } = render(
      <Stack direction="row" align="center" justify="space-between" noWrap>
        {children}
      </Stack>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const stackEl = container.firstChild as HTMLElement;
    expect(stackEl).toHaveAttribute(
      "class",
      stackConstruction.root({
        direction: "row",
        align: "center",
        justify: "space-between",
        noWrap: true,
      })
    );
  });

  it("matches the rendered root for rowGap and columnGap", () => {
    const { container } = render(
      <Stack rowGap={8} columnGap={8}>
        {children}
      </Stack>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const stackEl = container.firstChild as HTMLElement;
    expect(stackEl).toHaveAttribute(
      "class",
      stackConstruction.root({ rowGap: true, columnGap: true })
    );
  });

  it("matches the rendered root for gap={0}", () => {
    const { container } = render(<Stack gap={0}>{children}</Stack>);
    // eslint-disable-next-line testing-library/no-node-access
    const stackEl = container.firstChild as HTMLElement;
    expect(stackEl).toHaveAttribute(
      "class",
      stackConstruction.root({ gap: false })
    );
  });

  it("sets the gap variable the root reads by default", () => {
    const { container } = render(<Stack>{children}</Stack>);
    // eslint-disable-next-line testing-library/no-node-access
    const stackEl = container.firstChild as HTMLElement;
    // `vars.gap` is a `var(--name)` reference; the inline style sets `--name`.
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      stackConstruction.vars.gap
    )?.[1];
    expect(customProperty).toBeDefined();
    expect(stackEl.style.getPropertyValue(customProperty!)).not.toBe("");
  });

  it("does not set the gap variable when gap={0}", () => {
    const { container } = render(<Stack gap={0}>{children}</Stack>);
    // eslint-disable-next-line testing-library/no-node-access
    const stackEl = container.firstChild as HTMLElement;
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      stackConstruction.vars.gap
    )?.[1];
    expect(customProperty).toBeDefined();
    expect(stackEl.style.getPropertyValue(customProperty!)).toBe("");
  });
});

describe("baseline cross-axis alignment", () => {
  it("applies align-items: baseline and the published baseline class", () => {
    render(
      <Stack direction="row" align="baseline" data-testid="test-stack">
        {children}
      </Stack>
    );
    const stackEl = screen.getByTestId("test-stack");
    expect(stackEl).toHaveStyle("align-items: baseline");
    expect(stackEl).toHaveClass(stackClasses.align.baseline);
  });
});
