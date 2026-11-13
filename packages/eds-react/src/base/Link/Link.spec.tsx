import React from "react";
import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { Link } from "./Link";

describe("Link", () => {
  it("has no a11y violations", async () => {
    const { container } = render(<Link href="#">Link</Link>);
    expect(await axe(container)).toHaveNoViolations();
  });
  it("external link sets target", () => {
    render(
      <Link external={true} href="#">
        Link
      </Link>
    );
    const linkEl = screen.getByText("Link");
    expect(linkEl).toHaveAttribute("target", "_blank");
  });
  it("internal link sets no target", () => {
    render(<Link href="#">Link</Link>);
    const linkEl = screen.getByText("Link");
    expect(linkEl).not.toHaveAttribute("target");
  });
  it("target can be set with prop", () => {
    render(
      <Link target="_self" href="#">
        Link
      </Link>
    );
    const linkEl = screen.getByText("Link");
    expect(linkEl).toHaveAttribute("target", "_self");
  });
  it("target prop is greater than external prop", () => {
    render(
      <Link target="_self" external={true} href="#">
        Link
      </Link>
    );
    const linkEl = screen.getByText("Link");
    expect(linkEl).toHaveAttribute("target", "_self");
  });
});
