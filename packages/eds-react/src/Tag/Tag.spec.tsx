import React from "react";
import { render, screen } from "@testing-library/react";
import Tag from "@epicgames/eds-react/Tag";
import { Icon } from "@epicgames/eds-react/Icon";
import { commonTests } from "../../../../tests/common-test-utils";
import { tagConstruction, type Variants } from "./tagConstruction";
import { tagClasses } from "./tagClasses.css";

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

describe("tagConstruction conformance", () => {
  it("matches the rendered root for the default variants", () => {
    render(<Tag label="Default" data-testid="tag" />);
    expect(screen.getByTestId("tag")).toHaveAttribute(
      "class",
      tagConstruction.root()
    );
  });

  it.each(["sm", "md", "lg"] as const)(
    "matches the rendered root for size=%s",
    size => {
      render(<Tag label="Sized" size={size} data-testid="tag" />);
      expect(screen.getByTestId("tag")).toHaveAttribute(
        "class",
        tagConstruction.root({ size })
      );
    }
  );

  it("matches the rendered root for a high-emphasis, non-default color", () => {
    render(
      <Tag label="Emphasis" emphasis="high" color="blue" data-testid="tag" />
    );
    expect(screen.getByTestId("tag")).toHaveAttribute(
      "class",
      tagConstruction.root({ emphasis: "high", color: "blue" })
    );
  });

  it("matches the rendered root for the interactive compound variant", () => {
    render(
      <Tag
        label="Interactive"
        as="a"
        href="#"
        interactive
        color="red"
        emphasis="low"
        data-testid="tag"
      />
    );
    expect(screen.getByTestId("tag")).toHaveAttribute(
      "class",
      tagConstruction.root({ interactive: true, color: "red", emphasis: "low" })
    );
  });

  it("matches the rendered label and link-hint classes", () => {
    render(<Tag label="Hint" as="a" href="#" interactive showLinkHint />);
    expect(screen.getByText("Hint")).toHaveAttribute(
      "class",
      tagConstruction.label
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(document.querySelector("svg")).toHaveAttribute(
      "class",
      tagConstruction.linkHint
    );
  });

  describe("compound variants", () => {
    // Driven off `tagClasses`'s own `color`/`emphasis` keys, not a hand-written
    // list, so this self-updates if a color or emphasis value is added.
    const colorKeys = Object.keys(tagClasses.color) as Variants["color"][];
    const emphasisKeys = Object.keys(
      tagClasses.emphasis
    ) as Variants["emphasis"][];

    // The recipe declares a `color × emphasis` compound entry (26, applied
    // regardless of `interactive`) and a `color × emphasis × interactive: true`
    // entry layering on hover/press state (26 more) — 52 in total. Testing
    // every color at both emphasis levels, with `interactive` both off and on,
    // exercises every one of them at least once.
    it.each(
      emphasisKeys.flatMap(emphasis =>
        colorKeys.flatMap(color =>
          [false, true].map(
            interactive => [emphasis, color, interactive] as const
          )
        )
      )
    )(
      "matches the rendered root for emphasis=%s, color=%s, interactive=%s",
      (emphasis, color, interactive) => {
        render(
          <Tag
            label="Combo"
            emphasis={emphasis}
            color={color}
            interactive={interactive}
            data-testid="tag"
          />
        );
        expect(screen.getByTestId("tag")).toHaveAttribute(
          "class",
          tagConstruction.root({ emphasis, color, interactive })
        );
      }
    );
  });

  it("matches the rendered icon class", () => {
    render(<Tag label="Icon" icon={<Icon data-testid="tag-icon" />} />);
    expect(screen.getByTestId("tag-icon")).toHaveAttribute(
      "class",
      tagConstruction.icon
    );
  });

  it("assigns vars.iconSize on the icon element", () => {
    const customProperty = /^var\((--[^)]+)\)$/.exec(
      tagConstruction.vars.iconSize
    )?.[1];
    expect(customProperty).toBeDefined();

    const { unmount } = render(
      <Tag label="Icon" size="sm" icon={<Icon data-testid="tag-icon" />} />
    );
    const smValue = screen
      .getByTestId("tag-icon")
      .style.getPropertyValue(customProperty!);
    expect(smValue).not.toBe("");
    unmount();

    render(
      <Tag label="Icon" size="lg" icon={<Icon data-testid="tag-icon" />} />
    );
    const lgValue = screen
      .getByTestId("tag-icon")
      .style.getPropertyValue(customProperty!);
    expect(lgValue).not.toBe("");
    expect(lgValue).not.toBe(smValue);
  });
});
