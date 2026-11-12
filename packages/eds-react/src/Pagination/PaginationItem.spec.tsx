import React from "react";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../tests/common-test-utils";
import { PaginationItem } from "./PaginationItem";
import { root as paginationItemRoot } from "./PaginationItem.css";

commonTests(
  <PaginationItem
    goToPageLabel="Go to page 1"
    nextPageLabel="Go to next page"
    prevPageLabel="Go to previous page"
    page={1}
    type="page"
  />
);

describe("PaginationItem types", () => {
  it("renders a page button with page number", () => {
    render(
      <PaginationItem goToPageLabel="Go to page 3" page={3} type="page" />
    );
    expect(screen.getByRole("button")).toHaveTextContent("3");
    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-label",
      "Go to page 3"
    );
  });

  it("renders selected page with aria-current", () => {
    render(
      <PaginationItem
        goToPageLabel="Go to page 1"
        page={1}
        type="page"
        selected
      />
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-current", "page");
  });

  it("renders non-selected page without aria-current", () => {
    render(
      <PaginationItem
        goToPageLabel="Go to page 1"
        page={1}
        type="page"
        selected={false}
      />
    );
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-current");
  });

  it("renders previous button with chevron icon", () => {
    render(
      <PaginationItem
        prevPageLabel="Go to previous page"
        page={1}
        type="previous"
      />
    );
    expect(screen.getByLabelText("Go to previous page")).toBeInTheDocument();
  });

  it("renders next button with chevron icon", () => {
    render(
      <PaginationItem nextPageLabel="Go to next page" page={2} type="next" />
    );
    expect(screen.getByLabelText("Go to next page")).toBeInTheDocument();
  });

  it("renders start ellipsis", () => {
    render(<PaginationItem page={null} type="start-ellipsis" />);
    expect(screen.getByText("…")).toBeInTheDocument();
  });

  it("renders end ellipsis", () => {
    render(<PaginationItem page={null} type="end-ellipsis" />);
    expect(screen.getByText("…")).toBeInTheDocument();
  });

  it("renders ellipsis with custom children", () => {
    render(
      <PaginationItem page={null} type="start-ellipsis">
        <span>---</span>
      </PaginationItem>
    );
    expect(screen.getByText("---")).toBeInTheDocument();
  });

  it("returns null for unsupported type (first/last)", () => {
    const { container } = render(
      // @ts-expect-error testing unsupported type
      <PaginationItem page={1} type="first" />
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe("PaginationItem disabled", () => {
  it("renders disabled page button", () => {
    render(
      <PaginationItem
        goToPageLabel="Go to page 1"
        page={1}
        type="page"
        disabled
      />
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders disabled previous button", () => {
    render(
      <PaginationItem
        prevPageLabel="Go to previous page"
        page={0}
        type="previous"
        disabled
      />
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders disabled next button", () => {
    render(
      <PaginationItem
        nextPageLabel="Go to next page"
        page={6}
        type="next"
        disabled
      />
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });
});

describe("PaginationItem sizes", () => {
  // Assert the exact root recipe variant class is applied so each size
  // test fails when the `size` prop stops flowing into the recipe.
  it.each(["sm", "md"] as const)(
    "applies the %s size variant class on page-type items",
    size => {
      render(
        <PaginationItem
          goToPageLabel="Go to page 1"
          page={1}
          type="page"
          size={size}
        />
      );
      expect(screen.getByRole("button")).toHaveClass(
        paginationItemRoot.classNames.variants.size[size]
      );
    }
  );

  it.each([
    { type: "previous" as const, label: { prevPageLabel: "Previous" } },
    { type: "next" as const, label: { nextPageLabel: "Next" } },
  ])("applies size=sm on $type-type items", ({ type, label }) => {
    render(
      <PaginationItem
        {...label}
        page={type === "previous" ? 0 : 2}
        type={type}
        size="sm"
      />
    );
    expect(screen.getByRole("button")).toHaveClass(
      paginationItemRoot.classNames.variants.size.sm
    );
  });

  it("applies size=sm on ellipsis items (no button role)", () => {
    const { container } = render(
      <PaginationItem page={null} type="start-ellipsis" size="sm" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass(paginationItemRoot.classNames.variants.size.sm);
  });
});

describe("PaginationItem page content", () => {
  it("renders custom children for page type", () => {
    render(
      <PaginationItem goToPageLabel="Go to page 1" page={1} type="page">
        <span>Custom</span>
      </PaginationItem>
    );
    expect(screen.getByText("Custom")).toBeInTheDocument();
  });
});
