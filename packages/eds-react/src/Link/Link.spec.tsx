/* eslint-disable jest-dom/prefer-to-have-attribute */
import React from "react";
import { cx } from "classix";
import { act, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import Link from "@epicgames/eds-react/Link";
import Button from "@epicgames/eds-react/Button";
import ArrowRightIcon from "@epicgames/eds-react/icons/ArrowRightIcon";
import { commonTests } from "../../../../tests/common-test-utils";
import { visuallyHiddenConstruction } from "../base/VisuallyHidden/visuallyHiddenConstruction";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableColumn,
  TableCell,
} from "../Table";
import { linkConstruction } from "./linkConstruction";

commonTests(<Link href="">Link</Link>);

it("has default values", () => {
  render(<Link href="#">Link</Link>);
  const linkEl = screen.getByText("Link");
  expect(linkEl.nodeName).toBe("A");
  expect(linkEl.getAttribute("class")).toContain("primary");
  expect(linkEl.getAttribute("class")).toContain("md");
  expect(linkEl).toHaveStyle("max-width: fit-content");
});

it("has aria-hidden for external link", () => {
  render(
    <Link external href="#">
      Link
    </Link>
  );
  const externalArrow = screen.getByText("↗");
  expect(externalArrow).toHaveAttribute("aria-hidden");
});

it("renders icon", () => {
  const LinkIcon = jest.fn();
  render(
    <Link href="" icon={<LinkIcon />}>
      Link
    </Link>
  );
  expect(LinkIcon).toHaveBeenCalledTimes(1);
  expect(LinkIcon).toHaveBeenCalled();
});

it("logs error for target _blank usage", () => {
  const consoleSpy = jest.spyOn(console, "error").mockImplementation();
  render(
    <Link href="#" target="_blank">
      Link
    </Link>
  );
  expect(consoleSpy).toHaveBeenCalledWith(
    "Link:",
    expect.arrayContaining([
      expect.stringContaining(
        'Use the `external` prop instead of target="_blank"'
      ),
    ])
  );
  consoleSpy.mockRestore();
});

it("logs error for external without externalLabel", () => {
  const consoleSpy = jest.spyOn(console, "error").mockImplementation();
  render(
    <Link href="#" external>
      Link
    </Link>
  );
  expect(consoleSpy).toHaveBeenCalledWith(
    "Link:",
    expect.arrayContaining([
      expect.stringContaining(
        "Provide an accessible `externalLabel` when `external` is true"
      ),
    ])
  );
  consoleSpy.mockRestore();
});

it("renders external label visually hidden when icon is present", () => {
  render(
    <Link
      href="#"
      external
      externalLabel="opens in a new tab"
      icon={<span>icon</span>}
    >
      Link
    </Link>
  );
  expect(screen.getByText(/opens in a new tab/)).toHaveAttribute(
    "class",
    visuallyHiddenConstruction.root
  );
});

it("renders external label inline when icon is null", () => {
  render(
    <Link href="#" external externalLabel="opens in a new tab" icon={null}>
      Link
    </Link>
  );
  expect(screen.getByText(/opens in a new tab/)).toBeInTheDocument();
});

it("does not render arrow when external with icon", () => {
  render(
    <Link
      href="#"
      external
      externalLabel="opens in new tab"
      icon={<span data-testid="custom-icon">icon</span>}
    >
      Link
    </Link>
  );
  expect(screen.queryByText("↗")).not.toBeInTheDocument();
  expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
});

it("does not render arrow when external with icon=null", () => {
  render(
    <Link href="#" external externalLabel="opens in new tab" icon={null}>
      Link
    </Link>
  );
  expect(screen.queryByText("↗")).not.toBeInTheDocument();
});

describe("inside a Table", () => {
  const TableWithLinks = () => (
    <Table>
      <TableHead>
        <TableRow>
          <TableColumn>Name</TableColumn>
          <TableColumn>Docs</TableColumn>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>
            <Link href="#one">First</Link>
          </TableCell>
          <TableCell>
            <Link href="#two" visitedLinkColor>
              Second
            </Link>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );

  // Table links are standalone, so they lose the resting underline. Their
  // remaining affordances must stay intact.
  it("has no a11y violations", async () => {
    const { baseElement } = render(<TableWithLinks />);
    expect(
      await axe(baseElement, { rules: { region: { enabled: false } } })
    ).toHaveNoViolations();
  });

  it("renders native anchors that are keyboard focusable", () => {
    render(<TableWithLinks />);
    const linkEl = screen.getByText("First");
    expect(linkEl.nodeName).toBe("A");
    expect(linkEl).toHaveAttribute("href", "#one");
    act(() => linkEl.focus());
    expect(linkEl).toHaveFocus();
  });
});

describe("Visited link color", () => {
  it("applies visited color when visitedLinkColor is true", () => {
    render(
      <Link href="#" visitedLinkColor={true}>
        Link
      </Link>
    );
    const linkEl = screen.getByText("Link");
    expect(linkEl.getAttribute("class")).toContain("visitedLinkColor_true");
  });

  it("prevents visited color when visitedLinkColor is false", () => {
    render(
      <Link href="#" visitedLinkColor={false}>
        Link
      </Link>
    );
    const linkEl = screen.getByText("Link");
    expect(linkEl.getAttribute("class")).toContain("visitedLinkColor_false");
  });

  it("uses default behavior when visitedLinkColor is undefined", () => {
    render(<Link href="#">Link</Link>);
    const linkEl = screen.getByText("Link");
    expect(linkEl.getAttribute("class")).not.toContain("visitedLinkColor");
  });
});

describe("linkConstruction conformance", () => {
  const variants = ["primary", "secondary"] as const;
  const sizes = ["lg", "md", "sm"] as const;
  const visitedLinkColors = [true, false] as const;

  it.each(variants)("matches the rendered root for variant=%s", variant => {
    render(
      <Link href="#" variant={variant}>
        Link
      </Link>
    );
    expect(screen.getByText("Link")).toHaveAttribute(
      "class",
      cx(
        linkConstruction.root({ size: "md", variant }),
        linkConstruction.paginationHook
      )
    );
  });

  it.each(sizes)("matches the rendered root for size=%s", size => {
    render(
      <Link href="#" size={size}>
        Link
      </Link>
    );
    expect(screen.getByText("Link")).toHaveAttribute(
      "class",
      cx(
        linkConstruction.root({ size, variant: "primary" }),
        linkConstruction.paginationHook
      )
    );
  });

  it.each(visitedLinkColors)(
    "matches the rendered root for visitedLinkColor=%s",
    visitedLinkColor => {
      render(
        <Link href="#" visitedLinkColor={visitedLinkColor}>
          Link
        </Link>
      );
      expect(screen.getByText("Link")).toHaveAttribute(
        "class",
        cx(
          linkConstruction.root({
            size: "md",
            variant: "primary",
            visitedLinkColor,
          }),
          linkConstruction.paginationHook
        )
      );
    }
  );

  it.each([true, false] as const)(
    "keeps the same classes regardless of external=%s",
    external => {
      render(
        <Link href="#" external={external} externalLabel="opens in a new tab">
          Link
        </Link>
      );
      expect(screen.getByText("Link")).toHaveAttribute(
        "class",
        cx(
          linkConstruction.root({ size: "md", variant: "primary" }),
          linkConstruction.paginationHook
        )
      );
    }
  );

  it("matches the rendered root for a combined non-default variant, size, and visitedLinkColor", () => {
    render(
      <Link href="#" variant="secondary" size="lg" visitedLinkColor={true}>
        Link
      </Link>
    );
    expect(screen.getByText("Link")).toHaveAttribute(
      "class",
      cx(
        linkConstruction.root({
          size: "lg",
          variant: "secondary",
          visitedLinkColor: true,
        }),
        linkConstruction.paginationHook
      )
    );
  });

  it("applies only the pagination hook when rendered polymorphically", () => {
    render(
      <Link href="#" data-polymorphic-component={true}>
        Link
      </Link>
    );
    expect(screen.getByText("Link")).toHaveAttribute(
      "class",
      linkConstruction.paginationHook
    );
  });
});

describe("icon slot", () => {
  it("marks the icon prop with the icon slot and keeps its className", () => {
    render(
      <Link
        href="#"
        icon={<svg data-testid="own-icon" className="consumer-class" />}
      >
        Link
      </Link>
    );
    const icon = screen.getByTestId("own-icon");
    expect(icon).toHaveClass(linkConstruction.icon);
    expect(icon).toHaveClass("consumer-class");
  });

  it("does not mark icons nested in the link's children", () => {
    render(
      <Link href="#">
        <Button icon={<ArrowRightIcon data-testid="nested-icon" />}>
          Button
        </Button>
      </Link>
    );
    expect(screen.getByTestId("nested-icon")).not.toHaveClass(
      linkConstruction.icon
    );
  });
});
