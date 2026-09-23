import React from "react";
import { render, screen } from "@testing-library/react";
import { ModalContent } from "./ModalContent";
import { ModalContext } from "./ModalContext";
import type { ModalContextValue } from "./ModalContext";
import { modalContent as modalRecipe } from "./Modal.css";

describe("ModalContent", () => {
  const defaultContext: ModalContextValue = {
    scrollPosition: "none",
    generatedId: "test-id",
    isOverflown: false,
    setScrollPosition: jest.fn(),
    setIsOverflown: jest.fn(),
  };

  const renderWithContext = (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ui: React.ReactElement<any>,
    context: Partial<ModalContextValue> = {}
  ) => {
    return render(
      <ModalContext.Provider value={{ ...defaultContext, ...context }}>
        {ui}
      </ModalContext.Provider>
    );
  };

  // For the layout-stability assertions we need the parent recipe class
  // (`Modal_modalContent_scrollable_true|false`) above the inner ModalContent
  // because the descendant CSS selectors in ModalContent.css.ts target
  // `${scrollableTrue|False} &`. Renders WITHOUT this wrapper exercise the
  // base styles only.
  const renderWithParent = (isOverflown: boolean) =>
    render(
      <div className={modalRecipe({ scrollable: isOverflown })}>
        <ModalContext.Provider value={{ ...defaultContext, isOverflown }}>
          <ModalContent data-testid="modal-content">Content</ModalContent>
        </ModalContext.Provider>
      </div>
    );

  it("renders children", () => {
    renderWithContext(<ModalContent>Test Content</ModalContent>);

    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("forwards ref correctly", () => {
    const ref = React.createRef<HTMLDivElement>();
    renderWithContext(<ModalContent ref={ref}>Content</ModalContent>);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it("applies additional props", () => {
    renderWithContext(
      <ModalContent data-testid="modal-content" id="content-id">
        Content
      </ModalContent>
    );

    const content = screen.getByTestId("modal-content");
    expect(content).toHaveAttribute("id", "content-id");
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("renders when overflown", () => {
    renderWithContext(
      <ModalContent data-testid="modal-content">Content</ModalContent>,
      { isOverflown: true }
    );

    const content = screen.getByTestId("modal-content");
    expect(content).toHaveAttribute("tabIndex", "0");
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("renders when not overflown", () => {
    renderWithContext(
      <ModalContent data-testid="modal-content">Content</ModalContent>,
      { isOverflown: false }
    );

    const content = screen.getByTestId("modal-content");
    expect(content).not.toHaveAttribute("tabIndex");
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("handles multiple children", () => {
    renderWithContext(
      <ModalContent>
        <div>Child 1</div>
        <div>Child 2</div>
        <div>Child 3</div>
      </ModalContent>
    );

    expect(screen.getByText("Child 1")).toBeInTheDocument();
    expect(screen.getByText("Child 2")).toBeInTheDocument();
    expect(screen.getByText("Child 3")).toBeInTheDocument();
  });

  it("handles nested elements", () => {
    renderWithContext(
      <ModalContent>
        <div data-testid="parent">
          <div data-testid="child">Nested Content</div>
        </div>
      </ModalContent>
    );

    expect(screen.getByTestId("parent")).toBeInTheDocument();
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("merges external ref with internal ref", () => {
    const externalRef = React.createRef<HTMLDivElement>();
    renderWithContext(
      <ModalContent ref={externalRef} data-testid="modal-content">
        Content
      </ModalContent>
    );

    expect(externalRef.current).toBeInstanceOf(HTMLDivElement);
    expect(externalRef.current).toBe(screen.getByTestId("modal-content"));
  });

  // Regression: Modal flickered at boundary heights because
  // ModalContent.css.ts swapped padding-block / margin between the scrollable
  // and non-scrollable states, which changed scrollHeight/clientHeight and
  // fed back into `useIsOverflown`'s ResizeObserver. The fix is to keep
  // padding-block constant and use a layout-neutral focus indicator
  // (an inset outline) instead of a margin/border swap. These tests lock the
  // invariant: ModalContent's layout-affecting CSS must not differ between
  // overflown and non-overflown states.
  describe("layout stability across isOverflown", () => {
    // Property-name fragments that, if set by ANY CSS rule scoped to a
    // `scrollable_(true|false)` ancestor of the inner ModalContent, would
    // re-introduce the box-dimension oscillation that the fix removed.
    // Matches `padding`, `padding-block-*`, `padding-inline-*`, `margin`,
    // `margin-block-*`, `border-*`, `width`, `height`, etc. anywhere in the
    // property name, plus the shorthand `border` itself.
    const LAYOUT_AFFECTING_PROPS = [
      "padding",
      "padding-top",
      "padding-right",
      "padding-bottom",
      "padding-left",
      "padding-block",
      "padding-block-start",
      "padding-block-end",
      "padding-inline",
      "padding-inline-start",
      "padding-inline-end",
      "margin",
      "margin-top",
      "margin-right",
      "margin-bottom",
      "margin-left",
      "margin-block",
      "margin-block-start",
      "margin-block-end",
      "margin-inline",
      "margin-inline-start",
      "margin-inline-end",
      "border",
      "border-width",
      "border-style",
      "border-top-width",
      "border-right-width",
      "border-bottom-width",
      "border-left-width",
      "width",
      "min-width",
      "max-width",
      "height",
      "min-height",
      "max-height",
      "box-sizing",
    ];

    // Collect every rule that targets the inner ModalContent under a parent
    // scrollable_true or scrollable_false ancestor — the place where a
    // future regression could re-introduce the bug.
    const findScrollableScopedRules = () => {
      const rules: CSSStyleRule[] = [];
      for (let s = 0; s < document.styleSheets.length; s++) {
        let cssRules: CSSRuleList;
        try {
          cssRules = document.styleSheets[s].cssRules;
        } catch {
          continue; // cross-origin or empty sheet
        }
        for (let i = 0; i < cssRules.length; i++) {
          const r = cssRules[i] as CSSStyleRule;
          if (!r.selectorText) continue;
          if (
            r.selectorText.includes("scrollable_true") ||
            r.selectorText.includes("scrollable_false")
          ) {
            rules.push(r);
          }
        }
      }
      return rules;
    };

    it("no scrollable_*-scoped rule sets a layout-affecting property on ModalContent", () => {
      const rules = findScrollableScopedRules();
      // Sanity: at least one rule should exist (the :focus-visible one)
      // so we know the stylesheet was injected.
      expect(rules.length).toBeGreaterThan(0);

      // JSDOM's CSSStyleDeclaration doesn't expose `.item()`/numeric-index
      // iteration reliably, so scan the rule body text instead. The body is
      // everything between `{ … }` and contains `prop: value;` declarations.
      const violations: Array<{ selector: string; prop: string }> = [];
      for (const rule of rules) {
        const text = rule.cssText;
        for (const prop of LAYOUT_AFFECTING_PROPS) {
          // Match the property at the start of a declaration: preceded by
          // `{`, `;`, or whitespace, and followed by optional whitespace and
          // a `:`. Anchoring on the preceding boundary avoids matching e.g.
          // `border` inside `border-radius`.
          const re = new RegExp(
            `[{;\\s]${prop.replace(/-/g, "\\-")}\\s*:`,
            "i"
          );
          if (re.test(text)) {
            violations.push({ selector: rule.selectorText, prop });
          }
        }
      }
      expect(violations).toEqual([]);
    });

    it("renders non-zero padding-block in both isOverflown states", () => {
      const { unmount } = renderWithParent(false);
      const notOverflownEl = screen.getByTestId("modal-content");
      const notOverflownPbs =
        getComputedStyle(notOverflownEl).paddingBlockStart;
      const notOverflownPbe = getComputedStyle(notOverflownEl).paddingBlockEnd;
      expect(notOverflownPbs).not.toBe("");
      expect(notOverflownPbs).not.toBe("0px");
      expect(notOverflownPbe).not.toBe("");
      expect(notOverflownPbe).not.toBe("0px");
      unmount();

      renderWithParent(true);
      const overflownEl = screen.getByTestId("modal-content");
      const overflownPbs = getComputedStyle(overflownEl).paddingBlockStart;
      const overflownPbe = getComputedStyle(overflownEl).paddingBlockEnd;
      expect(overflownPbs).not.toBe("");
      expect(overflownPbs).not.toBe("0px");
      expect(overflownPbe).not.toBe("");
      expect(overflownPbe).not.toBe("0px");
    });

    it("uses an inset outline (not margin/border) for scrollable :focus-visible", () => {
      // Locate the generated rule in the injected stylesheets so the test
      // doesn't depend on a focus event firing inside JSDOM (which doesn't
      // resolve `:focus-visible` reliably). The rule's selectorText will
      // contain both `scrollable_true` and `:focus-visible`.
      const focusVisibleRule = findScrollableScopedRules().find(
        r =>
          r.selectorText.includes("scrollable_true") &&
          r.selectorText.includes(":focus-visible")
      );

      expect(focusVisibleRule).toBeDefined();
      const ruleText = focusVisibleRule!.cssText;
      // An inset outline is the focus indicator: a solid outline pulled inside
      // the border-box with a negative outline-offset. Unlike an inset
      // box-shadow it is not clipped along the scroll axis (so the ring is not
      // cut off at the top/bottom edges), and like box-shadow it has no layout
      // impact, so the focus transition cannot re-trigger the overflow check.
      expect(ruleText).toMatch(/outline:\s*[^;]*\bsolid\b/);
      // Pulled inside the border-box via a negative (calc) offset.
      expect(ruleText).toMatch(/outline-offset:\s*calc\(/);
      // A box-shadow on the scroll container clips on the scroll axis — it must
      // not be the indicator mechanism here.
      expect(ruleText).not.toMatch(/box-shadow\s*:/);
      // The old margin/border swap must not come back — it's what caused the
      // dimension shift on focus transition. Match `margin`, `margin-block`,
      // `margin-inline`, `margin-top`, etc.
      expect(ruleText).not.toMatch(/(?:^|\s|;)margin[-\w]*\s*:/);
      // Same for any border-* declaration.
      expect(ruleText).not.toMatch(/(?:^|\s|;)border[-\w]*\s*:/);
    });
  });
});
