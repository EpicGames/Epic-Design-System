import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Text from "@eds/react/Text";
import Tab from "@eds/react/Tab";
import Tabs from "@eds/react/Tabs";
import { commonTests } from "../../../../tests/common-test-utils";
import { tabClasses } from "../Tab/Tab.css";
import * as tabsCss from "./Tabs.css";

// Mock ResizeObserver for scroll-related code paths. Save the original so
// this file-level mock is restored after the suite and cannot leak into
// other test files sharing the same jsdom environment.
const originalResizeObserver = window.ResizeObserver;
beforeAll(() => {
  window.ResizeObserver = jest.fn();
  window.ResizeObserver.prototype.observe = jest.fn();
  window.ResizeObserver.prototype.unobserve = jest.fn();
  window.ResizeObserver.prototype.disconnect = jest.fn();
});
afterAll(() => {
  window.ResizeObserver = originalResizeObserver;
});

// Mock for testing scroll button rendering. Reset between every test so
// assertions outside the "scroll behavior" describe never inherit stale
// values from a prior test.
const mockScrollReturn = {
  isOverflown: false,
  canScrollStart: false,
  canScrollEnd: false,
  handleScroll: jest.fn(),
};
beforeEach(() => {
  mockScrollReturn.isOverflown = false;
  mockScrollReturn.canScrollStart = false;
  mockScrollReturn.canScrollEnd = false;
  mockScrollReturn.handleScroll = jest.fn();
});
jest.mock("./useTabsScroll", () => ({
  useTabsScroll: () => mockScrollReturn,
}));

const template = (
  <Tabs>
    <Tab
      label="API calls"
      content={<Text variant="uiMD">API calls content</Text>}
    />
    <Tab
      label="Achievements"
      content={<Text variant="uiMD">Achievements content</Text>}
    />
    <Tab
      label="Lobbies"
      disabled
      content={<Text variant="uiMD">Lobbies content</Text>}
    />
  </Tabs>
);

commonTests(template);

describe("Tabs", () => {
  describe("sizes", () => {
    it.each(["sm", "md", "lg"] as const)("renders with size=%s", size => {
      render(
        <Tabs size={size}>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(
        tabsCss.columnGap.classNames.variants.size[size]
      );
    });

    it("defaults to size md when no size is provided", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(
        tabsCss.columnGap.classNames.variants.size.md
      );
    });
  });

  describe("alignment", () => {
    it.each(["start", "center", "end"] as const)(
      "renders with align=%s",
      align => {
        render(
          <Tabs align={align}>
            <Tab label="Home" />
            <Tab label="Profile" />
          </Tabs>
        );
        const tablist = screen.getByRole("tablist");
        expect(tablist).toHaveClass(
          tabsCss.tabList.classNames.variants.align[align]
        );
      }
    );

    it("defaults to align start when no align is provided", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(
        tabsCss.tabList.classNames.variants.align.start
      );
    });
  });

  describe("divider", () => {
    it("renders a divider when divider prop is true", () => {
      const { container } = render(
        <Tabs divider>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const dividerEl = container.querySelector(`.${tabsCss.divider}`);
      expect(dividerEl).toBeInTheDocument();
    });

    it("does not render a divider by default", () => {
      const { container } = render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const dividerEl = container.querySelector(`.${tabsCss.divider}`);
      expect(dividerEl).not.toBeInTheDocument();
    });
  });

  describe("content mode", () => {
    it("renders tab panels when tabs have content", () => {
      render(
        <Tabs>
          <Tab label="Home" content={<div>Home content</div>} />
          <Tab label="Profile" content={<div>Profile content</div>} />
        </Tabs>
      );
      // With content, Radix renders tabpanels
      expect(screen.getByRole("tabpanel")).toBeInTheDocument();
      expect(screen.getByText("Home content")).toBeInTheDocument();
    });

    it("does not render tab panels when tabs have no content", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
      expect(screen.getByRole("tablist")).toBeInTheDocument();
    });

    it("renders only the selected tab panel content", () => {
      render(
        <Tabs defaultValue={1}>
          <Tab value={0} label="Home" content={<div>Home content</div>} />
          <Tab value={1} label="Profile" content={<div>Profile content</div>} />
        </Tabs>
      );
      expect(screen.getByText("Profile content")).toBeInTheDocument();
      expect(screen.queryByText("Home content")).not.toBeInTheDocument();
    });
  });

  describe("uncontrolled with defaultValue", () => {
    it("selects the tab matching defaultValue", () => {
      render(
        <Tabs defaultValue="profile">
          <Tab value="home" label="Home" />
          <Tab value="profile" label="Profile" />
          <Tab value="settings" label="Settings" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[1]).toHaveClass(tabClasses.classNames.variants.selected.true);
      expect(tabs[2]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
    });

    it("selects the first tab by default when no defaultValue or value is provided", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).toHaveClass(tabClasses.classNames.variants.selected.true);
      expect(tabs[1]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
    });

    it("changes selected tab on click in uncontrolled mode", async () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).toHaveClass(tabClasses.classNames.variants.selected.true);
      await userEvent.click(tabs[1]);
      expect(tabs[1]).toHaveClass(tabClasses.classNames.variants.selected.true);
      expect(tabs[0]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
    });
  });

  describe("controlled value with onChange", () => {
    it("correct tab is selected when using string value in controlled mode", () => {
      render(
        <Tabs value="2">
          <Tab value="1" label="Home" />
          <Tab value="3" label="Log out" disabled />
          <Tab value="2" label="Profile" />
        </Tabs>
      );
      expect(screen.getByRole("tablist")).toBeInTheDocument();
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");
      expect(tabs[2]).toHaveClass(tabClasses.classNames.variants.selected.true);
      expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    });

    it("correct tab is selected when using number value in controlled mode", () => {
      render(
        <Tabs value={2}>
          <Tab value={1} label="Home" />
          <Tab value={3} label="Log out" disabled />
          <Tab value={2} label="Profile" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");
      expect(tabs[2]).toHaveClass(tabClasses.classNames.variants.selected.true);
      expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    });

    it("correct tab is selected when using number value 0 in controlled mode", () => {
      render(
        <Tabs value={0}>
          <Tab value={1} label="Home" />
          <Tab value={0} label="Profile" />
          <Tab value={2} label="Log out" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).toHaveClass(tabClasses.classNames.variants.selected.true);
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[2]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[2]).toHaveAttribute("aria-selected", "false");
    });

    it("correct tab is selected in controlled mode with automatic index-based values", () => {
      render(
        <Tabs value={1}>
          <Tab label="Home" />
          <Tab label="Profile" />
          <Tab label="Log out" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).toHaveClass(tabClasses.classNames.variants.selected.true);
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[2]).not.toHaveClass(
        tabClasses.classNames.variants.selected.true
      );
      expect(tabs[2]).toHaveAttribute("aria-selected", "false");
    });

    it("calls onChange when a tab is clicked", async () => {
      const onChange = jest.fn();
      render(
        <Tabs value="home" onChange={onChange}>
          <Tab value="home" label="Home" />
          <Tab value="profile" label="Profile" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      await userEvent.click(tabs[1]);
      expect(onChange).toHaveBeenCalledWith("profile", expect.any(Object));
    });

    it("calls onChange with index-based value when Tab has no value prop", async () => {
      const onChange = jest.fn();
      render(
        <Tabs value={0} onChange={onChange}>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      await userEvent.click(tabs[1]);
      expect(onChange).toHaveBeenCalledWith(1, expect.any(Object));
    });
  });

  describe("tab click selects the tab", () => {
    it("clicking a tab with content switches the visible panel", async () => {
      render(
        <Tabs>
          <Tab label="Home" content={<div>Home content</div>} />
          <Tab label="Profile" content={<div>Profile content</div>} />
        </Tabs>
      );
      expect(screen.getByText("Home content")).toBeInTheDocument();
      expect(screen.queryByText("Profile content")).not.toBeInTheDocument();

      await userEvent.click(screen.getByRole("tab", { name: "Profile" }));

      expect(screen.getByText("Profile content")).toBeInTheDocument();
      expect(screen.queryByText("Home content")).not.toBeInTheDocument();
    });

    it("calls the Tab's own onClick handler when clicked", async () => {
      const onClick = jest.fn();
      render(
        <Tabs>
          <Tab label="Home" onClick={onClick} />
          <Tab label="Profile" />
        </Tabs>
      );
      await userEvent.click(screen.getAllByRole("tab")[0]);
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });

  describe("disableScroll", () => {
    it("applies disableScroll variant class when disableScroll is true", () => {
      render(
        <Tabs disableScroll>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(
        tabsCss.tabList.classNames.variants.disableScroll.true
      );
    });

    it("applies non-disableScroll variant class by default", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(
        tabsCss.tabList.classNames.variants.disableScroll.false
      );
    });
  });

  describe("disabled tab", () => {
    it("sets aria-disabled on a disabled tab", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[1]).toHaveAttribute("aria-disabled", "true");
    });

    it("sets tabindex -1 on disabled tabs", () => {
      render(
        <Tabs>
          <Tab as="a" label="Log in" disabled />
          <Tab label="Log out" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).toHaveAttribute("tabindex", "-1");
      expect(tabs[1]).toHaveAttribute("tabindex", "-1");
    });

    it("disabled tab has pointer-events none preventing clicks", async () => {
      const onChange = jest.fn();
      render(
        <Tabs value="home" onChange={onChange}>
          <Tab value="home" label="Home" />
          <Tab value="profile" label="Profile" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[1]).toHaveAttribute("aria-disabled", "true");
      // userEvent honors CSS pointer-events: none by refusing to click;
      // this raised rejection is the positive signal that the component's
      // CSS-based click prevention is wired up. onChange must also stay
      // silent.
      await expect(userEvent.click(tabs[1])).rejects.toThrow(
        /pointer-events: none/
      );
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("aria-label", () => {
    it("passes aria-label to the wrapper in no-content mode", () => {
      const { container } = render(
        <Tabs aria-label="Navigation tabs">
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      // In no-content mode, aria-label is spread onto the outer wrapper via rootProps
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const wrapper = container.querySelector(`.${tabsCss.tabListWrapper}`);
      expect(wrapper).toHaveAttribute("aria-label", "Navigation tabs");
    });

    it("passes aria-label to the root in content mode", () => {
      const { container } = render(
        <Tabs aria-label="Content tabs">
          <Tab label="Home" content={<div>Home</div>} />
          <Tab label="Profile" content={<div>Profile</div>} />
        </Tabs>
      );
      // In content mode, aria-label is spread onto BaseTabs.Root via rootProps
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const root = container.querySelector(`.${tabsCss.root}`);
      expect(root).toHaveAttribute("aria-label", "Content tabs");
    });
  });

  describe("content mode with divider", () => {
    it("renders divider in content mode", () => {
      const { container } = render(
        <Tabs divider>
          <Tab label="Home" content={<div>Home content</div>} />
          <Tab label="Profile" content={<div>Profile content</div>} />
        </Tabs>
      );
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const dividerEl = container.querySelector(`.${tabsCss.divider}`);
      expect(dividerEl).toBeInTheDocument();
    });
  });

  describe("content mode alignment", () => {
    it("applies alignment in content mode", () => {
      render(
        <Tabs align="center">
          <Tab label="Home" content={<div>Home content</div>} />
          <Tab label="Profile" content={<div>Profile content</div>} />
        </Tabs>
      );
      expect(screen.getByRole("tablist")).toHaveClass(
        tabsCss.tabList.classNames.variants.align.center
      );
    });
  });

  describe("content mode sizes", () => {
    it.each(["sm", "md", "lg"] as const)(
      "applies size=%s in content mode",
      size => {
        render(
          <Tabs size={size}>
            <Tab label="Home" content={<div>Home content</div>} />
            <Tab label="Profile" content={<div>Profile content</div>} />
          </Tabs>
        );
        expect(screen.getByRole("tablist")).toHaveClass(
          tabsCss.columnGap.classNames.variants.size[size]
        );
      }
    );
  });

  describe("scroll behavior", () => {
    beforeEach(() => {
      mockScrollReturn.isOverflown = false;
      mockScrollReturn.canScrollStart = false;
      mockScrollReturn.canScrollEnd = false;
      mockScrollReturn.handleScroll = jest.fn();
    });

    it("does not render scroll buttons when disableScroll is true", () => {
      mockScrollReturn.isOverflown = true;
      mockScrollReturn.canScrollStart = true;
      mockScrollReturn.canScrollEnd = true;

      render(
        <Tabs disableScroll>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      // Scroll buttons should not be rendered when disableScroll is true
      // even when isOverflown is true
      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("renders scroll buttons when overflow is detected and can scroll end", () => {
      mockScrollReturn.isOverflown = true;
      mockScrollReturn.canScrollStart = false;
      mockScrollReturn.canScrollEnd = true;

      const { container } = render(
        <Tabs>
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
        </Tabs>
      );

      // Scroll buttons have aria-hidden, use container query
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const scrollBtns = container.querySelectorAll(`.${tabsCss.scrollButton}`);
      expect(scrollBtns.length).toBe(1);
    });

    it("renders both scroll buttons when can scroll both directions", () => {
      mockScrollReturn.isOverflown = true;
      mockScrollReturn.canScrollStart = true;
      mockScrollReturn.canScrollEnd = true;

      const { container } = render(
        <Tabs>
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
        </Tabs>
      );

      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const scrollBtns = container.querySelectorAll(`.${tabsCss.scrollButton}`);
      expect(scrollBtns.length).toBe(2);
    });

    it("calls handleScroll when end scroll button is clicked", async () => {
      mockScrollReturn.isOverflown = true;
      mockScrollReturn.canScrollEnd = true;

      const { container } = render(
        <Tabs>
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
        </Tabs>
      );

      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const scrollBtn = container.querySelector(`.${tabsCss.scrollButton}`);
      await userEvent.click(scrollBtn!);
      expect(mockScrollReturn.handleScroll).toHaveBeenCalledWith("end");
    });

    it("calls handleScroll with start when start scroll button is clicked", async () => {
      mockScrollReturn.isOverflown = true;
      mockScrollReturn.canScrollStart = true;
      mockScrollReturn.canScrollEnd = false;

      const { container } = render(
        <Tabs>
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
        </Tabs>
      );

      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const scrollBtn = container.querySelector(`.${tabsCss.scrollButton}`);
      await userEvent.click(scrollBtn!);
      expect(mockScrollReturn.handleScroll).toHaveBeenCalledWith("start");
    });

    it("uses start alignment when not overflown", () => {
      render(
        <Tabs align="center">
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
        </Tabs>
      );

      const tablist = screen.getByRole("tablist");
      // When not overflown, uses the align prop (center)
      expect(tablist).toHaveClass(
        tabsCss.tabList.classNames.variants.align.center
      );
    });

    it("overrides alignment to start when overflown", () => {
      mockScrollReturn.isOverflown = true;

      render(
        <Tabs align="center">
          <Tab label="Tab 1" />
          <Tab label="Tab 2" />
        </Tabs>
      );

      const tablist = screen.getByRole("tablist");
      // When overflown, alignment is forced to "start"
      expect(tablist).toHaveClass(
        tabsCss.tabList.classNames.variants.align.start
      );
    });

    it("renders without scroll buttons in content mode when disableScroll is true", () => {
      mockScrollReturn.isOverflown = true;
      mockScrollReturn.canScrollStart = true;
      mockScrollReturn.canScrollEnd = true;
      render(
        <Tabs disableScroll>
          <Tab label="Home" content={<div>Home content</div>} />
          <Tab label="Profile" content={<div>Profile content</div>} />
        </Tabs>
      );
      // Tabs render as role="tab". The scroll chevrons, when shown, are
      // role="button". With disableScroll they must be absent — even though
      // useTabsScroll is mocked to report overflow.
      expect(screen.getAllByRole("tab")).toHaveLength(2);
      expect(screen.queryAllByRole("button")).toHaveLength(0);
    });

    it("renders scroll buttons in content mode when overflown", () => {
      mockScrollReturn.isOverflown = true;
      mockScrollReturn.canScrollStart = true;
      mockScrollReturn.canScrollEnd = true;

      const { container } = render(
        <Tabs>
          <Tab label="Tab 1" content={<div>Content 1</div>} />
          <Tab label="Tab 2" content={<div>Content 2</div>} />
        </Tabs>
      );

      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const scrollBtns = container.querySelectorAll(`.${tabsCss.scrollButton}`);
      expect(scrollBtns.length).toBe(2);
    });

    it("overrides alignment to start when overflown in content mode", () => {
      mockScrollReturn.isOverflown = true;

      render(
        <Tabs align="end">
          <Tab label="Tab 1" content={<div>Content 1</div>} />
          <Tab label="Tab 2" content={<div>Content 2</div>} />
        </Tabs>
      );

      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(
        tabsCss.tabList.classNames.variants.align.start
      );
    });
  });

  describe("content mode disableScroll", () => {
    it("applies disableScroll in content mode", () => {
      render(
        <Tabs disableScroll>
          <Tab label="Home" content={<div>Home</div>} />
          <Tab label="Profile" content={<div>Profile</div>} />
        </Tabs>
      );
      expect(screen.getByRole("tablist")).toHaveClass(
        tabsCss.tabList.classNames.variants.disableScroll.true
      );
    });
  });

  describe("Tab value edge cases", () => {
    it("handles tabs without explicit value (uses index)", () => {
      const onChange = jest.fn();
      render(
        <Tabs onChange={onChange}>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      // First tab should be selected by default (index 0)
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).toHaveClass(tabClasses.classNames.variants.selected.true);
    });

    it("handles Tab with value=0 and content mode", () => {
      render(
        <Tabs defaultValue={0}>
          <Tab value={0} label="Home" content={<div>Home content</div>} />
          <Tab value={1} label="Profile" content={<div>Profile content</div>} />
        </Tabs>
      );
      expect(screen.getByText("Home content")).toBeInTheDocument();
    });

    it("uses valueProp when both valueProp and defaultValueProp are not provided (first child value)", () => {
      render(
        <Tabs>
          <Tab value="custom" label="Custom" />
          <Tab label="Other" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).toHaveClass(tabClasses.classNames.variants.selected.true);
    });
  });

  describe("Tab gap prop", () => {
    it("applies the custom gap inline style to the tabs container", () => {
      // The Stack applies `gap` as an inline CSS var; compare the tablist
      // container's inline style between the custom-gap and default cases.
      const { container: custom, unmount } = render(
        <Tabs gap={32}>
          <Tab label="Home" content={<div>Home</div>} />
          <Tab label="Profile" content={<div>Profile</div>} />
        </Tabs>
      );
      // eslint-disable-next-line testing-library/no-node-access
      const customStyle = (custom.firstChild as HTMLElement).getAttribute(
        "style"
      );
      unmount();

      const { container: defaults } = render(
        <Tabs>
          <Tab label="Home" content={<div>Home</div>} />
          <Tab label="Profile" content={<div>Profile</div>} />
        </Tabs>
      );
      // eslint-disable-next-line testing-library/no-node-access
      const defaultStyle = (defaults.firstChild as HTMLElement).getAttribute(
        "style"
      );
      expect(customStyle).not.toBe(defaultStyle);
      expect(customStyle ?? "").toMatch(/32/);
    });
  });

  describe("Tab divider in no-content mode", () => {
    it("renders divider correctly", () => {
      const { container } = render(
        <Tabs divider>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const dividerEl = container.querySelector(`.${tabsCss.divider}`);
      expect(dividerEl).toBeInTheDocument();
    });
  });
});
