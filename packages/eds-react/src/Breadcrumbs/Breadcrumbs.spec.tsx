import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import * as itemStyles from "./BreadcrumbItem.css";
import { type BreadcrumbsProps, Breadcrumbs, BreadcrumbItem } from ".";

const template = (props?: BreadcrumbsProps) => (
  <Breadcrumbs aria-label="Breadcrumb" {...props}>
    <BreadcrumbItem href="#">Default Item 1</BreadcrumbItem>
    <BreadcrumbItem href="#" disabled>
      Accessibility Item 2
    </BreadcrumbItem>
  </Breadcrumbs>
);

const harness = {
  get nav() {
    return screen.getByRole<HTMLElement>("navigation");
  },
  get links() {
    const [defaultLink, accessibilityLink] =
      screen.getAllByRole<HTMLAnchorElement>("link");

    return { defaultLink, accessibilityLink };
  },
};

const { variant, size, underlined } = itemStyles.link.classNames.variants;

describe("<Breadcrumbs />", () => {
  commonTests(template());

  it("consumes the accessibility properties", () => {
    render(template());

    expect(harness.nav).toHaveAttribute("aria-label", "Breadcrumb");
  });

  it("logs error when aria-label is missing", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();
    render(
      <Breadcrumbs>
        <BreadcrumbItem href="#">Item</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(consoleSpy).toHaveBeenCalledWith(
      "Breadcrumbs:",
      expect.arrayContaining([
        expect.stringContaining(
          "A `nav` element is not labelled. Provide `aria-label`"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("renders icon when provided", () => {
    const TestIcon = () => <svg data-testid="breadcrumb-icon" />;
    TestIcon.displayName = "TestIcon";
    render(
      <Breadcrumbs aria-label="Test" icon={<TestIcon />}>
        <BreadcrumbItem href="#">Item</BreadcrumbItem>
      </Breadcrumbs>
    );
    expect(screen.getByTestId("breadcrumb-icon")).toBeInTheDocument();
  });

  it("renders nothing when no valid children", () => {
    const { container } = render(<Breadcrumbs aria-label="Test" />);
    // eslint-disable-next-line testing-library/no-node-access, testing-library/no-container
    const ol = container.querySelector("ol");
    expect(ol).not.toBeInTheDocument();
  });

  describe("<BreadcrumbItem />", () => {
    it("consumes the default properties", () => {
      render(template());

      expect(harness.links.defaultLink).toHaveClass(variant.primary, size.md);
    });

    it("consumes the passed properties", () => {
      render(
        template({
          variant: "secondary",
          size: "sm",
          underlined: true,
        })
      );

      expect(harness.links.defaultLink).toHaveClass(
        variant.secondary,
        size.sm,
        underlined.true
      );
    });

    it("consumes the accessibility properties", () => {
      render(template());

      expect(harness.links.accessibilityLink).toHaveAttribute(
        "aria-disabled",
        "true"
      );
      expect(harness.links.accessibilityLink).toHaveAttribute("tabindex", "-1");
    });

    it("fires onClick on non-disabled item", async () => {
      const onClick = jest.fn();
      render(
        <Breadcrumbs aria-label="Test">
          <BreadcrumbItem href="#" onClick={onClick}>
            Active
          </BreadcrumbItem>
        </Breadcrumbs>
      );
      const link = screen.getByRole("link");
      await userEvent.click(link);
      expect(onClick).toHaveBeenCalled();
    });
  });
});
