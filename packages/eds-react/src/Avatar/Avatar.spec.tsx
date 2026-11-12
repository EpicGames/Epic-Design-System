import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import React from "react";
import { commonTests } from "../../../../tests/common-test-utils";
import { Avatar } from "./Avatar";
import { Status } from "./Status";

const UsersIcon = jest.fn();
commonTests(<Avatar label="Cody Fisher" />);

it("shows user icon with icon prop", () => {
  const { container } = render(<Avatar label="Label" icon />);
  // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
  const svgEl = container.querySelector(`[viewBox="0 0 24 24"]`)!;
  expect(svgEl).toBeInTheDocument();
});

it("renders initial if no icon or image", () => {
  render(<Avatar label="dummy" />);
  const initial = screen.getByText("d");
  expect(initial).toBeInTheDocument();
});

it("is non-interactive without onClick and href", () => {
  render(<Avatar label="Label" />);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
});

it("shows ariaLabel for status", () => {
  render(<Avatar label="Label" status="online" statusLabel="Jest is online" />);
  expect(screen.getByText("Jest is online")).toBeInTheDocument();
});

it("hides label with hideLabel", () => {
  render(<Avatar label="John Doe" hideLabel />);
  const label = screen.getByText("John Doe");
  expect(label).toBeInTheDocument();
  // VisuallyHidden renders with clip styles to hide content visually
  expect(label).toHaveStyle({ clip: "rect(0px, 0px, 0px, 0px)" });
});

describe("with image", () => {
  const resetGlobalImage = window.Image;

  beforeAll(() => {
    // @ts-ignore
    window.Image = class MockImage {
      onload: () => void = () => {};
      src = "";
      constructor() {
        setTimeout(() => {
          this.onload();
        }, 400);
        return this;
      }
    };
  });

  afterAll(() => {
    window.Image = resetGlobalImage;
  });

  it("renders initial before image if no icon prop", () => {
    //Tests trimmed leading space.
    render(<Avatar label=" John Doe" image="dummy.jpg" />);
    expect(screen.getByText("J")).toBeInTheDocument();
    const image = screen.queryByRole("img");
    expect(image).not.toBeInTheDocument();
  });

  it("renders icon before image if has icon prop", () => {
    //Tests trimmed leading space.
    const { container } = render(
      <Avatar label=" John Doe" icon image="dummy.jpg" />
    );
    expect(screen.queryByText("J")).not.toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const svgEl = container.querySelector(`[viewBox="0 0 24 24"]`)!;
    expect(svgEl).toBeInTheDocument();
    const image = screen.queryByRole("img");
    expect(image).not.toBeInTheDocument();
  });

  it("renders image after it's loaded", () => {
    const { container } = render(
      <Avatar image="dummy.jpg" label="dummy" hideLabel />
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const i = container.querySelector("img")!;
    fireEvent.load(i);
    const initial = screen.queryByText("d");
    expect(initial).not.toBeInTheDocument();
  });

  it("renders icon when set to an Icon instance", () => {
    jest.clearAllMocks();
    render(<Avatar label=" John Doe" icon={<UsersIcon />} image="dummy.jpg" />);
    expect(screen.queryByText("J")).not.toBeInTheDocument();
    expect(UsersIcon).toHaveBeenCalledTimes(1);
  });

  it("has no a11y violations", async () => {
    const { container } = render(<Avatar label="John Doe" image="dummy.jpg" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// Status component branch coverage
// ---------------------------------------------------------------------------
describe("Status", () => {
  it.each(["online", "offline", "dnd", "away"] as const)(
    "renders %s status icon",
    status => {
      const { container } = render(<Status status={status} />);
      // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
      const svg = container.querySelector("svg");
      expect(svg).toBeInTheDocument();
      expect(screen.getByRole("status")).toBeInTheDocument();
    }
  );

  it("renders null for unknown status via default case", () => {
    // Force an unsupported value through the switch default branch
    const { container } = render(
      // @ts-expect-error Testing default case with unsupported status
      <Status status="unknown" />
    );
    // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
    const svg = container.querySelector("svg");
    expect(svg).not.toBeInTheDocument();
  });

  it("renders with size sm", () => {
    render(<Status status="online" size="sm" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders with size 2xl", () => {
    render(<Status status="online" size="2xl" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("supports polymorphic as prop", () => {
    render(<Status as="div" status="online" />);
    expect(screen.getByRole("status").tagName).toBe("DIV");
  });

  it("applies custom className", () => {
    render(<Status status="away" className="custom-class" />);
    expect(screen.getByRole("status")).toHaveClass("custom-class");
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Status status="dnd" ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
