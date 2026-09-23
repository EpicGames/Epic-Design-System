import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import { SideNavDualNavigation } from "./SideNavDualNavigation";
import { SideNavRoot } from "./SideNavRoot";
import { SideNavShell, SideNavMenu, SideNavMenuItem } from "./primitives";
import { SideNavLink } from "./SideNavLink";
import { SideNavButton } from "./SideNavButton";
import * as styles from "./SideNavDualNavigation.css";
import { shell } from "./primitives.css";

commonTests(
  <SideNavDualNavigation>
    <div>Content</div>
  </SideNavDualNavigation>
);

describe("SideNavDualNavigation", () => {
  it("should apply the dualNavigation class to the wrapper", () => {
    render(
      <SideNavDualNavigation data-testid="dual-wrapper">
        <SideNavRoot
          aria-label="Main categories"
          variant="floating"
          size="narrow"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavButton>Home</SideNavButton>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
        <SideNavRoot
          aria-label="Category details"
          variant="floating"
          size="standard"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavLink href="#item">Item</SideNavLink>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
      </SideNavDualNavigation>
    );

    // The dualNavigation class carries the 280px standardWidthVar override.
    expect(screen.getByTestId("dual-wrapper")).toHaveClass(
      styles.dualNavigation
    );
  });

  it("should render standard SideNavShell with standard size class", () => {
    render(
      <SideNavRoot
        aria-label="Account settings"
        variant="floating"
        size="standard"
      >
        <SideNavShell data-testid="standalone-shell">
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#item">Item</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const shellEl = screen.getByTestId("standalone-shell");
    expect(shellEl).toHaveClass(shell.classNames.variants.size.standard);
  });

  it("should not affect narrow SideNavShell class inside wrapper", () => {
    render(
      <SideNavDualNavigation>
        <SideNavRoot
          aria-label="Main categories"
          variant="floating"
          size="narrow"
        >
          <SideNavShell data-testid="narrow-shell">
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavButton>Home</SideNavButton>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
      </SideNavDualNavigation>
    );

    // Guards that the wrapper's standardWidthVar override does not leak into
    // narrow panels nested inside it.
    const shellEl = screen.getByTestId("narrow-shell");
    expect(shellEl).toHaveClass(shell.classNames.variants.size.narrow);
    expect(shellEl).not.toHaveClass(shell.classNames.variants.size.standard);
  });

  it("should support two SideNavRoot elements with independent keyboard navigation", async () => {
    const user = userEvent.setup();

    render(
      <SideNavDualNavigation>
        <SideNavRoot
          aria-label="Main categories"
          variant="floating"
          size="narrow"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavButton>Cat A</SideNavButton>
              </SideNavMenuItem>
              <SideNavMenuItem>
                <SideNavButton>Cat B</SideNavButton>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
        <SideNavRoot
          aria-label="Category details"
          variant="floating"
          size="standard"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavLink href="#detail-1">Detail 1</SideNavLink>
              </SideNavMenuItem>
              <SideNavMenuItem>
                <SideNavLink href="#detail-2">Detail 2</SideNavLink>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
      </SideNavDualNavigation>
    );

    expect(
      screen.getByRole("navigation", { name: "Main categories" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Category details" })
    ).toBeInTheDocument();

    const catA = screen.getByRole("button", { name: "Cat A" });
    const catB = screen.getByRole("button", { name: "Cat B" });
    catA.focus();
    expect(catA).toHaveFocus();

    await user.keyboard("{ArrowDown}");
    expect(catB).toHaveFocus();

    // Arrow-key movement in the standard panel must not be influenced by
    // prior movement in the narrow panel — each SideNavRoot has its own
    // focus scope.
    const detail1 = screen.getByRole("link", { name: "Detail 1" });
    const detail2 = screen.getByRole("link", { name: "Detail 2" });
    detail1.focus();
    expect(detail1).toHaveFocus();

    await user.keyboard("{ArrowDown}");
    expect(detail2).toHaveFocus();
  });

  it("should keep arrow-key focus scoped to each panel at boundaries", async () => {
    const user = userEvent.setup();

    render(
      <SideNavDualNavigation>
        <SideNavRoot
          aria-label="Main categories"
          variant="floating"
          size="narrow"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavButton>Cat A</SideNavButton>
              </SideNavMenuItem>
              <SideNavMenuItem>
                <SideNavButton>Cat B</SideNavButton>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
        <SideNavRoot
          aria-label="Category details"
          variant="floating"
          size="standard"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavLink href="#detail-1">Detail 1</SideNavLink>
              </SideNavMenuItem>
              <SideNavMenuItem>
                <SideNavLink href="#detail-2">Detail 2</SideNavLink>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
      </SideNavDualNavigation>
    );

    const catA = screen.getByRole("button", { name: "Cat A" });
    const catB = screen.getByRole("button", { name: "Cat B" });
    const detail1 = screen.getByRole("link", { name: "Detail 1" });
    const detail2 = screen.getByRole("link", { name: "Detail 2" });

    // ArrowDown on the last narrow item must not leak into the standard panel
    catB.focus();
    expect(catB).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(detail1).not.toHaveFocus();
    expect(detail2).not.toHaveFocus();

    // ArrowUp on the first standard item must not leak into the narrow panel
    detail1.focus();
    expect(detail1).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(catA).not.toHaveFocus();
    expect(catB).not.toHaveFocus();
  });

  it("should move focus between panels via Tab and Shift+Tab", async () => {
    const user = userEvent.setup();

    render(
      <SideNavDualNavigation>
        <SideNavRoot
          aria-label="Main categories"
          variant="floating"
          size="narrow"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavButton>Cat A</SideNavButton>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
        <SideNavRoot
          aria-label="Category details"
          variant="floating"
          size="standard"
        >
          <SideNavShell>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavLink href="#detail-1">Detail 1</SideNavLink>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
      </SideNavDualNavigation>
    );

    const catA = screen.getByRole("button", { name: "Cat A" });
    const detail1 = screen.getByRole("link", { name: "Detail 1" });

    catA.focus();
    expect(catA).toHaveFocus();

    await user.tab();
    expect(detail1).toHaveFocus();

    await user.tab({ shift: true });
    expect(catA).toHaveFocus();
  });

  it("should render with polymorphic `as` prop while preserving the dualNavigation class", () => {
    render(
      <SideNavDualNavigation as="section" data-testid="dual-wrapper">
        <div>Content</div>
      </SideNavDualNavigation>
    );

    const root = screen.getByTestId("dual-wrapper");
    expect(root.tagName).toBe("SECTION");
    expect(root).toHaveClass(styles.dualNavigation);
  });

  it("should apply the width override through an intermediate wrapper element", () => {
    render(
      <SideNavDualNavigation data-testid="dual-wrapper">
        <div data-testid="intermediate-wrapper">
          <SideNavRoot
            aria-label="Main categories"
            variant="floating"
            size="narrow"
          >
            <SideNavShell>
              <SideNavMenu>
                <SideNavMenuItem>
                  <SideNavButton>Cat A</SideNavButton>
                </SideNavMenuItem>
              </SideNavMenu>
            </SideNavShell>
          </SideNavRoot>
        </div>
      </SideNavDualNavigation>
    );

    const wrapper = screen.getByTestId("dual-wrapper");
    const intermediate = screen.getByTestId("intermediate-wrapper");
    const nav = screen.getByRole("navigation", { name: "Main categories" });

    expect(wrapper).toHaveClass(styles.dualNavigation);

    // Guards the descendant-selector choice in SideNavDualNavigation.css.ts:
    // a direct-child selector would break here because `intermediate` sits
    // between the wrapper and SideNavRoot.
    expect(wrapper).toContainElement(intermediate);
    expect(intermediate).toContainElement(nav);
  });

  it("should keep Tab working to the standard panel after a category swap replaces its items", async () => {
    const user = userEvent.setup();

    const Harness = () => {
      const [category, setCategory] = React.useState<"A" | "B">("A");
      const detailsByCategory = {
        A: ["A-detail-1", "A-detail-2"],
        B: ["B-detail-1", "B-detail-2"],
      };
      return (
        <SideNavDualNavigation>
          <SideNavRoot aria-label="Categories" variant="floating" size="narrow">
            <SideNavShell>
              <SideNavMenu>
                <SideNavMenuItem>
                  <SideNavButton
                    selected={category === "A"}
                    onClick={() => setCategory("A")}
                  >
                    Cat A
                  </SideNavButton>
                </SideNavMenuItem>
                <SideNavMenuItem>
                  <SideNavButton
                    selected={category === "B"}
                    onClick={() => setCategory("B")}
                  >
                    Cat B
                  </SideNavButton>
                </SideNavMenuItem>
              </SideNavMenu>
            </SideNavShell>
          </SideNavRoot>
          <SideNavRoot aria-label="Details" variant="floating" size="standard">
            <SideNavShell>
              <SideNavMenu>
                {detailsByCategory[category].map(id => (
                  <SideNavMenuItem key={id}>
                    <SideNavLink href={`#${id}`}>{id}</SideNavLink>
                  </SideNavMenuItem>
                ))}
              </SideNavMenu>
            </SideNavShell>
          </SideNavRoot>
        </SideNavDualNavigation>
      );
    };

    render(<Harness />);

    expect(screen.getByRole("link", { name: "A-detail-1" })).toHaveAttribute(
      "tabIndex",
      "0"
    );

    const catB = screen.getByRole("button", { name: "Cat B" });
    catB.focus();
    await user.keyboard("{Enter}");

    // After the swap the roving tabindex must re-anchor to the first
    // new item — the original bug left the standard panel with no tabbable
    // item, causing Tab to skip it entirely.
    const bDetail1 = screen.getByRole("link", { name: "B-detail-1" });
    const bDetail2 = screen.getByRole("link", { name: "B-detail-2" });
    expect(bDetail1).toHaveAttribute("tabIndex", "0");
    expect(bDetail2).toHaveAttribute("tabIndex", "-1");

    catB.focus();
    expect(catB).toHaveFocus();
    await user.tab();
    expect(bDetail1).toHaveFocus();

    await user.tab({ shift: true });
    expect(catB).toHaveFocus();
  });
});
