import React from "react";
import { render, screen } from "@testing-library/react";
import Counter from "@epicgames/eds-react/Counter";
import { Icon } from "../Icon";
import { SideNavItemContent } from "./SideNavItemContent";

// Mock classes
const mockClasses = {
  iconWrapper: "icon-wrapper-class",
  label: "label-class",
  endAdornmentWrapper: "end-adornment-class",
};

describe("SideNavItemContent", () => {
  it("renders children as label text", () => {
    render(
      <SideNavItemContent
        selected={false}
        size="standard"
        classes={mockClasses}
      >
        Label Text
      </SideNavItemContent>
    );
    expect(screen.getByText("Label Text")).toBeInTheDocument();
  });

  it("renders icon when provided", () => {
    render(
      <SideNavItemContent
        icon={<Icon data-testid="nav-icon" />}
        selected={false}
        size="standard"
        classes={mockClasses}
      >
        With Icon
      </SideNavItemContent>
    );
    expect(screen.getByTestId("nav-icon")).toBeInTheDocument();
  });

  it("does not render icon when not provided", () => {
    const { container } = render(
      <SideNavItemContent
        selected={false}
        size="standard"
        classes={mockClasses}
      >
        No Icon
      </SideNavItemContent>
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector(`.${mockClasses.iconWrapper}`)).toBeNull();
  });

  it("renders endAdornment as Counter with size sm", () => {
    render(
      <SideNavItemContent
        endAdornment={<Counter value={5} />}
        selected={false}
        size="standard"
        classes={mockClasses}
      >
        With Counter
      </SideNavItemContent>
    );
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("renders endAdornment as non-Counter element", () => {
    render(
      <SideNavItemContent
        endAdornment={<span data-testid="custom-adornment">Badge</span>}
        selected={false}
        size="standard"
        classes={mockClasses}
      >
        With Badge
      </SideNavItemContent>
    );
    expect(screen.getByTestId("custom-adornment")).toBeInTheDocument();
  });

  it("does not render endAdornment wrapper when endAdornment is not provided", () => {
    const { container } = render(
      <SideNavItemContent
        selected={false}
        size="standard"
        classes={mockClasses}
      >
        No Adornment
      </SideNavItemContent>
    );
    /* eslint-disable testing-library/no-container, testing-library/no-node-access */
    expect(
      container.querySelector(`.${mockClasses.endAdornmentWrapper}`)
    ).toBeNull();
    /* eslint-enable testing-library/no-container, testing-library/no-node-access */
  });

  it("renders with narrow size", () => {
    render(
      <SideNavItemContent selected={false} size="narrow" classes={mockClasses}>
        Narrow Label
      </SideNavItemContent>
    );
    expect(screen.getByText("Narrow Label")).toBeInTheDocument();
  });

  it("renders with selected state", () => {
    render(
      <SideNavItemContent selected={true} size="standard" classes={mockClasses}>
        Selected Label
      </SideNavItemContent>
    );
    expect(screen.getByText("Selected Label")).toBeInTheDocument();
  });
});
