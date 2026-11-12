import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Pagination from "@epicgames/eds-react/Pagination";
import { commonTests } from "../../../../tests/common-test-utils";

commonTests(
  <Pagination
    goToPageLabel="Go to page"
    nextPageLabel="Go to next page"
    prevPageLabel="Go to previous page"
    count={5}
  />
);

describe("Pagination", () => {
  it("renders page buttons", () => {
    render(
      <Pagination
        goToPageLabel="Go to page"
        nextPageLabel="Go to next page"
        prevPageLabel="Go to previous page"
        count={5}
      />
    );
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("renders previous and next buttons", () => {
    render(
      <Pagination
        goToPageLabel="Go to page"
        nextPageLabel="Go to next page"
        prevPageLabel="Go to previous page"
        count={5}
      />
    );
    expect(screen.getByLabelText("Go to previous page")).toBeInTheDocument();
    expect(screen.getByLabelText("Go to next page")).toBeInTheDocument();
  });

  it("disables previous button on first page", () => {
    render(
      <Pagination
        goToPageLabel="Go to page"
        nextPageLabel="Go to next page"
        prevPageLabel="Go to previous page"
        count={5}
      />
    );
    expect(screen.getByLabelText("Go to previous page")).toBeDisabled();
  });

  it("navigates to next page on click", async () => {
    const onChange = jest.fn();
    render(
      <Pagination
        goToPageLabel="Go to page"
        nextPageLabel="Go to next page"
        prevPageLabel="Go to previous page"
        count={5}
        onChange={onChange}
      />
    );
    await userEvent.click(screen.getByLabelText("Go to next page"));
    expect(onChange).toHaveBeenCalledWith(2, expect.anything());
  });

  it("renders ellipsis for many pages", () => {
    render(
      <Pagination
        goToPageLabel="Go to page"
        nextPageLabel="Go to next page"
        prevPageLabel="Go to previous page"
        count={20}
      />
    );
    expect(screen.getByText("…")).toBeInTheDocument();
  });

  it("renders with sm size", () => {
    render(
      <Pagination
        goToPageLabel="Go to page"
        nextPageLabel="Go to next page"
        prevPageLabel="Go to previous page"
        count={5}
        size="sm"
      />
    );
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("supports controlled page prop", () => {
    render(
      <Pagination
        goToPageLabel="Go to page"
        nextPageLabel="Go to next page"
        prevPageLabel="Go to previous page"
        count={5}
        page={3}
      />
    );
    // Page 3 should be current
    const page3Button = screen.getByText("3");
    // eslint-disable-next-line testing-library/no-node-access
    expect(page3Button.closest("button")).toHaveAttribute(
      "aria-current",
      "page"
    );
  });
});
