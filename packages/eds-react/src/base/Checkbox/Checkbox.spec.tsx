import React from "react";
import { axe } from "jest-axe";
import { render, fireEvent, screen } from "@testing-library/react";
import { Checkbox } from "./Checkbox";

let checkbox: HTMLElement;
const onChange = jest.fn();

it("has no a11y violations", async () => {
  const { container } = render(<CheckboxTest />);
  expect(await axe(container)).toHaveNoViolations();
});

it("should call `onChange` prop", () => {
  render(<CheckboxTest onChange={onChange} />);
  checkbox = screen.getByRole("checkbox");
  fireEvent.click(checkbox);
  expect(onChange).toHaveBeenCalled();
});

// Adapted from radix-ui/primitives' Checkbox tests (packages/react/checkbox/src/Checkbox.test.tsx).
function CheckboxTest(props: React.ComponentProps<typeof Checkbox>) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    containerRef.current
      // eslint-disable-next-line testing-library/no-node-access
      ?.querySelector("input")
      ?.setAttribute("aria-hidden", "true");
  }, []);
  return (
    <div ref={containerRef}>
      <Checkbox aria-label="basic checkbox" {...props} />
    </div>
  );
}
