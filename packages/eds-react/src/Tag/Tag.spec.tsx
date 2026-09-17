import React from "react";
import { render, screen } from "@testing-library/react";
import Tag from "@eds/react/Tag";
import { Icon } from "@eds/react/Icon";
import { commonTests } from "../../../../tests/common-test-utils";

commonTests(<Tag label="Label" />);

describe("Tag branch coverage", () => {
  it("renders with icon", () => {
    render(<Tag label="Status" icon={<Icon data-testid="tag-icon" />} />);
    expect(screen.getByTestId("tag-icon")).toBeInTheDocument();
  });

  it("renders without icon", () => {
    render(<Tag label="No Icon" />);
    expect(screen.getByText("No Icon")).toBeInTheDocument();
  });

  it("renders a link-hint SVG when interactive + showLinkHint", () => {
    const { container } = render(
      <Tag label="Click" as="a" interactive showLinkHint />
    );
    // The link hint renders as a ChevronRightIcon SVG inside the Tag.
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("warns when showLinkHint used without interactive", () => {
    const consoleSpy = jest.spyOn(console, "warn").mockImplementation();
    render(<Tag label="Test" showLinkHint />);
    expect(consoleSpy).toHaveBeenCalledWith(
      "Tag:",
      expect.arrayContaining([
        expect.stringContaining(
          "`showLinkHint` doesn't have any effect when tag is not interactive"
        ),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("does not render a link-hint SVG when not interactive", () => {
    const { container } = render(<Tag label="Static" />);
    // Non-interactive Tag must not render the chevron link hint.
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("applies distinct classNames for sm vs lg size", () => {
    const { container: sm, unmount } = render(<Tag label="T" size="sm" />);
    // eslint-disable-next-line testing-library/no-node-access
    const smClass = (sm.firstChild as HTMLElement).className;
    unmount();
    const { container: lg } = render(<Tag label="T" size="lg" />);
    // eslint-disable-next-line testing-library/no-node-access
    expect(smClass).not.toBe((lg.firstChild as HTMLElement).className);
  });

  it("applies a distinct className for non-default emphasis", () => {
    const { container: bold, unmount } = render(
      <Tag label="T" emphasis="bold" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const boldClass = (bold.firstChild as HTMLElement).className;
    unmount();
    const { container: def } = render(<Tag label="T" />);
    // eslint-disable-next-line testing-library/no-node-access
    expect(boldClass).not.toBe((def.firstChild as HTMLElement).className);
  });

  it("applies a distinct className for non-default color", () => {
    const { container: info, unmount } = render(<Tag label="T" color="info" />);
    // eslint-disable-next-line testing-library/no-node-access
    const infoClass = (info.firstChild as HTMLElement).className;
    unmount();
    const { container: def } = render(<Tag label="T" />);
    // eslint-disable-next-line testing-library/no-node-access
    expect(infoClass).not.toBe((def.firstChild as HTMLElement).className);
  });

  it("renders as custom element with as prop", () => {
    render(<Tag label="Link Tag" as="a" interactive />);
    // eslint-disable-next-line testing-library/no-node-access
    const tagElement = screen.getByText("Link Tag").closest("a");
    expect(tagElement).toBeInTheDocument();
  });
});
