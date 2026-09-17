import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../tests/common-test-utils";
import { SideNavShell, SideNavMenu, SideNavMenuItem } from "./primitives";
import { SideNavLink } from "./SideNavLink";
import { SideNavRoot } from "./SideNavRoot";
import { SideNavButton } from "./SideNavButton";
import { SideNavTreeItem } from "./SideNavTreeItem";

commonTests(
  <SideNavRoot aria-label="Main navigation">Test content</SideNavRoot>
);

describe("SideNav keyboard navigation", () => {
  it("should have only one tabbable item (roving tabindex pattern)", () => {
    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home">Home</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about">About</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#contact">Contact</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const aboutLink = screen.getByRole("link", { name: "About" });
    const contactLink = screen.getByRole("link", { name: "Contact" });

    // Only first item should be tabbable initially
    expect(homeLink).toHaveAttribute("tabIndex", "0");
    expect(aboutLink).toHaveAttribute("tabIndex", "-1");
    expect(contactLink).toHaveAttribute("tabIndex", "-1");
  });

  it("should navigate to next item with ArrowDown key", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home">Home</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about">About</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#contact">Contact</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const aboutLink = screen.getByRole("link", { name: "About" });

    // Focus first item
    homeLink.focus();
    expect(homeLink).toHaveFocus();

    // Press ArrowDown
    await user.keyboard("{ArrowDown}");

    // Should move to next item
    expect(aboutLink).toHaveFocus();
  });

  it("should navigate to previous item with ArrowUp key", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home">Home</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about">About</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#contact">Contact</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const aboutLink = screen.getByRole("link", { name: "About" });

    // Focus second item
    aboutLink.focus();
    expect(aboutLink).toHaveFocus();

    // Press ArrowUp
    await user.keyboard("{ArrowUp}");

    // Should move to previous item
    expect(homeLink).toHaveFocus();
  });

  it("should navigate to first item with Home key", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home">Home</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about">About</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#contact">Contact</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const contactLink = screen.getByRole("link", { name: "Contact" });

    // Focus last item
    contactLink.focus();
    expect(contactLink).toHaveFocus();

    // Press Home
    await user.keyboard("{Home}");

    // Should move to first item
    expect(homeLink).toHaveFocus();
  });

  it("should navigate to last item with End key", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home">Home</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about">About</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#contact">Contact</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const contactLink = screen.getByRole("link", { name: "Contact" });

    // Focus first item
    homeLink.focus();
    expect(homeLink).toHaveFocus();

    // Press End
    await user.keyboard("{End}");

    // Should move to last item
    expect(contactLink).toHaveFocus();
  });

  it("should skip disabled items in keyboard navigation", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home">Home</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about" disabled>
                About
              </SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#contact">Contact</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const aboutLink = screen.getByRole("link", { name: "About" });
    const contactLink = screen.getByRole("link", { name: "Contact" });

    // Disabled item should have tabIndex="-1"
    expect(aboutLink).toHaveAttribute("tabIndex", "-1");
    expect(aboutLink).toHaveAttribute("aria-disabled", "true");

    // Focus first item
    homeLink.focus();

    // Press ArrowDown - should skip disabled item
    await user.keyboard("{ArrowDown}");

    // Should skip the disabled "About" and focus "Contact"
    expect(contactLink).toHaveFocus();
  });

  it("should work with SideNavButton components", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavButton>Home</SideNavButton>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavButton>About</SideNavButton>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavButton>Contact</SideNavButton>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeButton = screen.getByRole("button", { name: "Home" });
    const aboutButton = screen.getByRole("button", { name: "About" });

    // Focus first button
    homeButton.focus();
    expect(homeButton).toHaveFocus();

    // Press ArrowDown
    await user.keyboard("{ArrowDown}");

    // Should move to next button
    expect(aboutButton).toHaveFocus();
  });

  it("should have correct ARIA attributes", () => {
    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home" selected>
                Home
              </SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about" disabled>
                About
              </SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(nav).toBeInTheDocument();

    const homeLink = screen.getByRole("link", { name: "Home" });
    expect(homeLink).toHaveAttribute("aria-current", "page");

    const aboutLink = screen.getByRole("link", { name: "About" });
    expect(aboutLink).toHaveAttribute("aria-disabled", "true");
  });

  it("should focus first non-disabled item when first item is disabled", () => {
    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home" disabled>
                Home
              </SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#about">About</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#contact">Contact</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const homeLink = screen.getByRole("link", { name: "Home" });
    const aboutLink = screen.getByRole("link", { name: "About" });
    const contactLink = screen.getByRole("link", { name: "Contact" });

    expect(homeLink).toHaveAttribute("tabIndex", "-1");
    expect(aboutLink).toHaveAttribute("tabIndex", "0");
    expect(contactLink).toHaveAttribute("tabIndex", "-1");
  });
});

describe("SideNavSection polymorphic as prop", () => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-require-imports
  const { SideNavSection } = require("./primitives");

  it("renders SideNavSection with custom element via as prop", () => {
    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavSection as="div" data-testid="custom-section">
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavLink href="#home">Home</SideNavLink>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavSection>
        </SideNavShell>
      </SideNavRoot>
    );

    const section = screen.getByTestId("custom-section");
    expect(section.tagName).toBe("DIV");
  });

  it("renders SideNavSection with default section element", () => {
    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavSection data-testid="default-section">
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavLink href="#home">Home</SideNavLink>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavSection>
        </SideNavShell>
      </SideNavRoot>
    );

    const section = screen.getByTestId("default-section");
    expect(section.tagName).toBe("SECTION");
  });
});

describe("SideNavItem with icon and endAdornment", () => {
  it("marks a selected SideNavLink with aria-current=page", () => {
    // Renamed from "renders SideNavLink with icon" — the original test
    // didn't pass an `icon` prop, it actually verified the `selected`
    // → `aria-current="page"` behaviour.
    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home" selected>
                Home
              </SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const link = screen.getByRole("link", { name: "Home" });
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("renders SideNavLink with as prop (polymorphic)", () => {
    render(
      <SideNavRoot aria-label="Main navigation">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink as="button">Custom Button</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    expect(
      screen.getByRole("button", { name: "Custom Button" })
    ).toBeInTheDocument();
  });
});

describe("SideNav roving tabindex stability under dynamic item sets", () => {
  const renderNav = (labels: string[]) => (
    <SideNavRoot aria-label="Dynamic nav">
      <SideNavShell>
        <SideNavMenu>
          {labels.map(label => (
            <SideNavMenuItem key={label}>
              <SideNavLink href={`#${label}`}>{label}</SideNavLink>
            </SideNavMenuItem>
          ))}
        </SideNavMenu>
      </SideNavShell>
    </SideNavRoot>
  );

  it("should re-anchor tabIndex=0 to the first item of a replaced item set", () => {
    const { rerender } = render(renderNav(["A", "B", "C"]));

    expect(screen.getByRole("link", { name: "A" })).toHaveAttribute(
      "tabIndex",
      "0"
    );
    expect(screen.getByRole("link", { name: "B" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );
    expect(screen.getByRole("link", { name: "C" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );

    rerender(renderNav(["D", "E", "F"]));

    expect(screen.getByRole("link", { name: "D" })).toHaveAttribute(
      "tabIndex",
      "0"
    );
    expect(screen.getByRole("link", { name: "E" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );
    expect(screen.getByRole("link", { name: "F" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );
  });

  it("should re-anchor tabIndex=0 when the active item unmounts while others remain", async () => {
    const user = userEvent.setup();

    const Harness = ({ hideB = false }: { hideB?: boolean }) => (
      <SideNavRoot aria-label="Active-unmount nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#A">A</SideNavLink>
            </SideNavMenuItem>
            {!hideB && (
              <SideNavMenuItem>
                <SideNavLink href="#B">B</SideNavLink>
              </SideNavMenuItem>
            )}
            <SideNavMenuItem>
              <SideNavLink href="#C">C</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const { rerender } = render(<Harness />);

    // Make B active. The focus-driven active-item update in useSideNavItem
    // fires on arrow-key navigation (not on bare focus()), so we focus B then
    // press ArrowUp+ArrowDown to walk A→B via the keyboard path, which
    // settles activeItemIndex on B.
    const linkB = screen.getByRole("link", { name: "B" });
    linkB.focus();
    expect(linkB).toHaveFocus();
    await user.keyboard("{ArrowUp}{ArrowDown}");
    expect(screen.getByRole("link", { name: "B" })).toHaveAttribute(
      "tabIndex",
      "0"
    );

    rerender(<Harness hideB />);

    const linkA = screen.getByRole("link", { name: "A" });
    const linkC = screen.getByRole("link", { name: "C" });
    const tabbable = [linkA, linkC].filter(
      el => el.getAttribute("tabIndex") === "0"
    );
    expect(tabbable).toHaveLength(1);
  });

  it("should re-anchor tabIndex=0 when all items unmount and a new set mounts", () => {
    const Harness = ({ showFirst }: { showFirst: boolean }) =>
      showFirst ? renderNav(["A", "B"]) : renderNav(["X", "Y", "Z"]);

    const { rerender } = render(<Harness showFirst />);
    expect(screen.getByRole("link", { name: "A" })).toHaveAttribute(
      "tabIndex",
      "0"
    );

    rerender(<Harness showFirst={false} />);

    const links = [
      screen.getByRole("link", { name: "X" }),
      screen.getByRole("link", { name: "Y" }),
      screen.getByRole("link", { name: "Z" }),
    ];
    const tabbable = links.filter(el => el.getAttribute("tabIndex") === "0");
    expect(tabbable).toHaveLength(1);
    expect(tabbable[0]).toHaveAccessibleName("X");
  });

  it("should re-anchor tabIndex=0 when the active item becomes disabled", () => {
    const Harness = ({ aDisabled = false }: { aDisabled?: boolean }) => (
      <SideNavRoot aria-label="Disabled-flip nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#A" disabled={aDisabled}>
                A
              </SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#B">B</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#C">C</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const { rerender } = render(<Harness />);
    expect(screen.getByRole("link", { name: "A" })).toHaveAttribute(
      "tabIndex",
      "0"
    );

    rerender(<Harness aDisabled />);

    const linkA = screen.getByRole("link", { name: "A" });
    const linkB = screen.getByRole("link", { name: "B" });
    const linkC = screen.getByRole("link", { name: "C" });
    expect(linkA).toHaveAttribute("tabIndex", "-1");
    const tabbable = [linkB, linkC].filter(
      el => el.getAttribute("tabIndex") === "0"
    );
    expect(tabbable).toHaveLength(1);
  });

  it("should keep the same active item when a non-active item unmounts", () => {
    const Harness = ({ hideC = false }: { hideC?: boolean }) => (
      <SideNavRoot aria-label="Non-active-unmount nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#A">A</SideNavLink>
            </SideNavMenuItem>
            <SideNavMenuItem>
              <SideNavLink href="#B">B</SideNavLink>
            </SideNavMenuItem>
            {!hideC && (
              <SideNavMenuItem>
                <SideNavLink href="#C">C</SideNavLink>
              </SideNavMenuItem>
            )}
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const { rerender } = render(<Harness />);
    expect(screen.getByRole("link", { name: "A" })).toHaveAttribute(
      "tabIndex",
      "0"
    );

    rerender(<Harness hideC />);

    expect(screen.getByRole("link", { name: "A" })).toHaveAttribute(
      "tabIndex",
      "0"
    );
    expect(screen.getByRole("link", { name: "B" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );
  });

  it("should have no tabbable item in an empty nav", () => {
    render(
      <SideNavRoot aria-label="Empty nav">
        <SideNavShell>
          <SideNavMenu />
        </SideNavShell>
      </SideNavRoot>
    );

    expect(screen.queryAllByRole("link")).toHaveLength(0);
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });

  it("should re-anchor tabIndex=0 to the first dynamic item when persistent siblings outlive the swap", () => {
    // Mirrors the DualNavigation story shape: a dynamic section that swaps
    // contents and a persistent section (e.g., a tree) that stays mounted.
    // The roving tabindex must land on the first dynamic item after a swap,
    // not on a persistent sibling that happens to have a lower registration
    // index.
    const Harness = ({ category }: { category: "A" | "B" }) => {
      const dynamic = category === "A" ? ["A1", "A2"] : ["B1", "B2"];
      return (
        <SideNavRoot aria-label="Persistent-sibling nav">
          <SideNavShell>
            <SideNavMenu>
              {dynamic.map(id => (
                <SideNavMenuItem key={id}>
                  <SideNavLink href={`#${id}`}>{id}</SideNavLink>
                </SideNavMenuItem>
              ))}
            </SideNavMenu>
            <SideNavMenu>
              <SideNavMenuItem>
                <SideNavLink href="#persistent">Persistent</SideNavLink>
              </SideNavMenuItem>
            </SideNavMenu>
          </SideNavShell>
        </SideNavRoot>
      );
    };

    const { rerender } = render(<Harness category="A" />);

    expect(screen.getByRole("link", { name: "A1" })).toHaveAttribute(
      "tabIndex",
      "0"
    );
    expect(screen.getByRole("link", { name: "Persistent" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );

    rerender(<Harness category="B" />);

    // After the swap, B1 (first dynamic item in DOM order) must carry
    // tabIndex=0, NOT the persistent sibling that outlived the swap.
    expect(screen.getByRole("link", { name: "B1" })).toHaveAttribute(
      "tabIndex",
      "0"
    );
    expect(screen.getByRole("link", { name: "B2" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );
    expect(screen.getByRole("link", { name: "Persistent" })).toHaveAttribute(
      "tabIndex",
      "-1"
    );
  });
});

describe("SideNavTreeItem", () => {
  it("should render with label", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent">
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    expect(screen.getByRole("button", { name: "Parent" })).toBeInTheDocument();
  });

  it("should be collapsed by default", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent">
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("link", { name: "Child" })
    ).not.toBeInTheDocument();
  });

  it("should expand when defaultExpanded is true", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Child" })).toBeVisible();
  });

  it("should toggle expanded state on click", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent">
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Child" })).toBeVisible();

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("link", { name: "Child" })
    ).not.toBeInTheDocument();
  });

  it("should support controlled expanded state", async () => {
    const onExpandedChange = jest.fn();

    const { rerender } = render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem
              label="Parent"
              expanded={false}
              onExpandedChange={onExpandedChange}
            >
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(trigger);
    expect(onExpandedChange).toHaveBeenCalledWith(true);

    rerender(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem
              label="Parent"
              expanded={true}
              onExpandedChange={onExpandedChange}
            >
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("should have correct ARIA attributes", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent Selected" selected defaultExpanded>
              <SideNavTreeItem label="Leaf Selected" selected />
            </SideNavTreeItem>
            <SideNavTreeItem label="Disabled" disabled>
              <SideNavMenuItem>
                <SideNavLink href="#child2">Child 2</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    // Parent with children should NOT have aria-current="page"
    const parentTrigger = screen.getByRole("button", {
      name: "Parent Selected",
    });
    expect(parentTrigger).not.toHaveAttribute("aria-current");
    expect(parentTrigger).toHaveAttribute("aria-expanded", "true");
    expect(parentTrigger).toHaveAttribute("aria-controls");

    // Leaf item (no children) should have aria-current="page"
    const leafTrigger = screen.getByRole("button", { name: "Leaf Selected" });
    expect(leafTrigger).toHaveAttribute("aria-current", "page");

    const disabledTrigger = screen.getByRole("button", { name: "Disabled" });
    expect(disabledTrigger).toHaveAttribute("aria-disabled", "true");
  });

  it("should not toggle when disabled", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Disabled" disabled>
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Disabled" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("should support nested tree items at multiple levels", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Level 0" defaultExpanded>
              <SideNavTreeItem label="Level 1" defaultExpanded>
                <SideNavMenuItem>
                  <SideNavLink href="#leaf">Level 2 Leaf</SideNavLink>
                </SideNavMenuItem>
              </SideNavTreeItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    expect(screen.getByRole("button", { name: "Level 0" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Level 1" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Level 2 Leaf" })).toBeVisible();
  });

  it("should participate in keyboard navigation", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="First" defaultExpanded>
              <SideNavMenuItem>
                <SideNavLink href="#child">Child</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
            <SideNavTreeItem label="Second">
              <SideNavMenuItem>
                <SideNavLink href="#child2">Child 2</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const firstTrigger = screen.getByRole("button", { name: "First" });
    firstTrigger.focus();
    expect(firstTrigger).toHaveFocus();

    // ArrowDown should move to the expanded child link
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("link", { name: "Child" })).toHaveFocus();

    // ArrowDown should move to the next tree item trigger
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Second" })).toHaveFocus();
  });

  it("should expand collapsed item with ArrowRight", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent">
              <SideNavTreeItem label="Child" />
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    trigger.focus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    await user.keyboard("{ArrowRight}");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Child" })).toBeInTheDocument();
  });

  it("should focus first child with ArrowRight when already expanded", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavTreeItem label="Child A" />
              <SideNavTreeItem label="Child B" />
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    trigger.focus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Child A" })).toHaveFocus();
  });

  it("should collapse expanded item with ArrowLeft", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavTreeItem label="Child" />
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    trigger.focus();
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{ArrowLeft}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("button", { name: "Child" })
    ).not.toBeInTheDocument();
  });

  it("should focus parent trigger with ArrowLeft on child item", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavTreeItem label="Child" />
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const childTrigger = screen.getByRole("button", { name: "Child" });
    childTrigger.focus();
    expect(childTrigger).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("button", { name: "Parent" })).toHaveFocus();
  });

  it("should render leaf item without chevron or aria-expanded", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Leaf item" />
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Leaf item" });
    expect(trigger).not.toHaveAttribute("aria-expanded");
    expect(trigger).not.toHaveAttribute("aria-controls");
  });

  it("should call onExpandedChange in uncontrolled mode", async () => {
    const onExpandedChange = jest.fn();
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" onExpandedChange={onExpandedChange}>
              <SideNavTreeItem label="Child" />
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const trigger = screen.getByRole("button", { name: "Parent" });
    await user.click(trigger);
    expect(onExpandedChange).toHaveBeenCalledWith(true);

    await user.click(trigger);
    expect(onExpandedChange).toHaveBeenCalledWith(false);
  });

  it("should add aria-label to expanded content list", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Categories" defaultExpanded>
              <SideNavTreeItem label="Sub-category" />
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    expect(screen.getByRole("button", { name: "Categories" })).toHaveAttribute(
      "aria-controls"
    );
    expect(
      screen.getByRole("list", { name: "Categories submenu" })
    ).toBeInTheDocument();
  });

  it("should support mixed SideNavLink and SideNavTreeItem in same menu", () => {
    render(
      <SideNavRoot aria-label="Mixed nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavMenuItem>
              <SideNavLink href="#home">Home</SideNavLink>
            </SideNavMenuItem>
            <SideNavTreeItem label="Categories" defaultExpanded>
              <SideNavTreeItem label="Sub-category" />
            </SideNavTreeItem>
            <SideNavMenuItem>
              <SideNavLink href="#settings">Settings</SideNavLink>
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Categories" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Sub-category" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Settings" })).toBeInTheDocument();
  });

  it("should render SideNavLink inside tree with chevron spacer for alignment", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavMenuItem>
                <SideNavLink href="#child">Child Link</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const link = screen.getByRole("link", { name: "Child Link" });
    expect(link).toBeVisible();
  });

  it("should render SideNavButton inside tree with chevron spacer for alignment", () => {
    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavMenuItem>
                <SideNavButton>Child Button</SideNavButton>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const button = screen.getByRole("button", { name: "Child Button" });
    expect(button).toBeVisible();
  });

  it("should focus parent trigger with ArrowLeft on child SideNavLink", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavMenuItem>
                <SideNavLink href="#child">Child Link</SideNavLink>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const childLink = screen.getByRole("link", { name: "Child Link" });
    childLink.focus();
    expect(childLink).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("button", { name: "Parent" })).toHaveFocus();
  });

  it("should focus parent trigger with ArrowLeft on child SideNavButton", async () => {
    const user = userEvent.setup();

    render(
      <SideNavRoot aria-label="Tree nav">
        <SideNavShell>
          <SideNavMenu>
            <SideNavTreeItem label="Parent" defaultExpanded>
              <SideNavMenuItem>
                <SideNavButton>Child Button</SideNavButton>
              </SideNavMenuItem>
            </SideNavTreeItem>
          </SideNavMenu>
        </SideNavShell>
      </SideNavRoot>
    );

    const childButton = screen.getByRole("button", { name: "Child Button" });
    childButton.focus();
    expect(childButton).toHaveFocus();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("button", { name: "Parent" })).toHaveFocus();
  });
});
