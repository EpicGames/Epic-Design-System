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

// See https://github.com/radix-ui/primitives/blob/004bcdc2d4affa5856d37c82ce278dc700d652f2/packages/react/checkbox/src/Checkbox.test.tsx#L123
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
