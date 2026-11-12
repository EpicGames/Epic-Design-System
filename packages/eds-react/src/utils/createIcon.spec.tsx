import React from "react";
import { render, screen } from "@testing-library/react";
import { createIcon } from "./createIcon";

describe("createIcon()", () => {
  it("creates an icon component", () => {
    const path = <rect width="24" height="24" />;
    const MyIcon = createIcon(path, "MyIcon");
    render(<MyIcon role="img" />);

    const iconEl = screen.getAllByRole("img", { hidden: true })[0];
    expect(iconEl.nodeName.toLowerCase()).toBe("svg");
    expect(iconEl).toHaveAttribute("aria-hidden");
    expect(iconEl).toHaveAttribute("width", "24");
  });

  test("forwards the ref", () => {
    const path = <rect width="24" height="24" />;
    const MyIcon = createIcon(path, "MyIcon");
    const ref = React.createRef<SVGSVGElement>();
    render(<MyIcon role="img" ref={ref} />);

    const iconEl = screen.getAllByRole("img", { hidden: true })[0];
    expect(ref.current).toBe(iconEl);
  });
});
