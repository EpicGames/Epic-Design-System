import React from "react";
import { render, screen } from "@testing-library/react";
import Stack from "@eds/react/Stack";
import { commonTests } from "../../../../tests/common-test-utils";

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

it("className can be set", () => {
  render(
    <Stack data-testid="test-stack" className="test-class">
      {children}
    </Stack>
  );
  const stackEl = screen.getByTestId("test-stack");
  expect(stackEl).toHaveClass("test-class");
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
