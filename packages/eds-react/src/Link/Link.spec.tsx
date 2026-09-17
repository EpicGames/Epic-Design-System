/* eslint-disable jest-dom/prefer-to-have-attribute */
import React from "react";
import { act, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import Link from "@eds/react/Link";
import { commonTests } from "../../../../tests/common-test-utils";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableColumn,
  TableCell,
} from "../Table";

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
  // The externalLabel should be in a VisuallyHidden component
  expect(screen.getByText(/opens in a new tab/)).toBeInTheDocument();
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
