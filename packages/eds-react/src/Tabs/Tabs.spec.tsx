import React from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DirectionProvider } from "@radix-ui/react-direction";
import Text from "@epicgames/eds-react/Text";
import Tab from "@epicgames/eds-react/Tab";
import Tabs from "@epicgames/eds-react/Tabs";
import { commonTests } from "../../../../tests/common-test-utils";
import { tabClasses } from "../Tab/tabClasses.css";
import { tabsClasses } from "./tabsClasses.css";
import { tabsConstruction } from "./tabsConstruction";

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
      expect(tablist).toHaveClass(tabsClasses.columnGap[size]);
    });

    it("defaults to size md when no size is provided", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(tabsClasses.columnGap.md);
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
        expect(tablist).toHaveClass(tabsClasses.align[align]);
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
      expect(tablist).toHaveClass(tabsClasses.align.start);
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
      const dividerEl = container.querySelector(`.${tabsClasses.divider}`);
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
      const dividerEl = container.querySelector(`.${tabsClasses.divider}`);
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
      expect(tabs[0]).not.toHaveClass(tabClasses.selected);
      expect(tabs[1]).toHaveClass(tabClasses.selected);
      expect(tabs[2]).not.toHaveClass(tabClasses.selected);
    });

    it("selects the first tab by default when no defaultValue or value is provided", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).toHaveClass(tabClasses.selected);
      expect(tabs[1]).not.toHaveClass(tabClasses.selected);
    });

    it("changes selected tab on click in uncontrolled mode", async () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[0]).toHaveClass(tabClasses.selected);
      await userEvent.click(tabs[1]);
      expect(tabs[1]).toHaveClass(tabClasses.selected);
      expect(tabs[0]).not.toHaveClass(tabClasses.selected);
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
      expect(tabs[0]).not.toHaveClass(tabClasses.selected);
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).not.toHaveClass(tabClasses.selected);
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");
      expect(tabs[2]).toHaveClass(tabClasses.selected);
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
      expect(tabs[0]).not.toHaveClass(tabClasses.selected);
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).not.toHaveClass(tabClasses.selected);
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");
      expect(tabs[2]).toHaveClass(tabClasses.selected);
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
      expect(tabs[0]).not.toHaveClass(tabClasses.selected);
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).toHaveClass(tabClasses.selected);
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[2]).not.toHaveClass(tabClasses.selected);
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
      expect(tabs[0]).not.toHaveClass(tabClasses.selected);
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).toHaveClass(tabClasses.selected);
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");
      expect(tabs[2]).not.toHaveClass(tabClasses.selected);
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
      expect(tablist).toHaveClass(tabsClasses.disableScroll.true);
    });

    it("applies non-disableScroll variant class by default", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass(tabsClasses.disableScroll.false);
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

    it("does not activate a disabled tab by pointer", async () => {
      const onChange = jest.fn();
      render(
        <Tabs value="home" onChange={onChange}>
          <Tab value="home" label="Home" />
          <Tab value="profile" label="Profile" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(tabs[1]).toHaveAttribute("aria-disabled", "true");
      // The tab stays a pointer target (so its cursor shows); the disabled
      // attribute is what keeps the click inert.
      await userEvent.click(tabs[1]);
      expect(onChange).not.toHaveBeenCalled();
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    });

    it("does not activate a disabled tab by keyboard", async () => {
      const onChange = jest.fn();
      render(
        <Tabs value="home" onChange={onChange}>
          <Tab value="home" label="Home" />
          <Tab value="profile" label="Profile" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      tabs[0].focus();
      await userEvent.keyboard("{ArrowRight}{Enter}{ }");
      expect(tabs[1]).not.toHaveFocus();
      // Enter / Space on the focused enabled tab may re-activate "home".
      expect(onChange).not.toHaveBeenCalledWith("profile", expect.anything());
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    });

    it("does not activate a disabled link tab", () => {
      const onChange = jest.fn();
      const onClick = jest.fn();
      render(
        <Tabs value="home" onChange={onChange}>
          <Tab value="home" label="Home" />
          <Tab
            as="a"
            href="#profile"
            value="profile"
            label="Profile"
            disabled
            onClick={onClick}
          />
        </Tabs>
      );
      const link = screen.getAllByRole("tab")[1];
      const click = new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
      });
      act(() => {
        link.dispatchEvent(click);
      });
      expect(click.defaultPrevented).toBe(true);
      expect(onClick).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();
    });

    it("shows the not-allowed cursor on a disabled tab", () => {
      render(
        <Tabs value="home">
          <Tab value="home" label="Home" />
          <Tab value="profile" label="Profile" disabled />
        </Tabs>
      );
      const tabs = screen.getAllByRole("tab");
      expect(getComputedStyle(tabs[1]).cursor).toBe("not-allowed");
      expect(getComputedStyle(tabs[1]).pointerEvents).not.toBe("none");
    });
  });

  describe("tablist accessible name", () => {
    it("names the tablist from aria-label in no-content mode", () => {
      render(
        <Tabs aria-label="Navigation tabs">
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      expect(
        screen.getByRole("tablist", { name: "Navigation tabs" })
      ).toBeInTheDocument();
    });

    it("names the tablist from aria-label in content mode", () => {
      render(
        <Tabs aria-label="Content tabs" data-testid="tabs">
          <Tab label="Home" content={<div>Home</div>} />
          <Tab label="Profile" content={<div>Profile</div>} />
        </Tabs>
      );
      expect(
        screen.getByRole("tablist", { name: "Content tabs" })
      ).toBeInTheDocument();
    });

    it.each([
      ["no-content", undefined],
      ["content", <div key="panel">Panel</div>],
    ])("names the tablist from aria-labelledby in %s mode", (_, content) => {
      render(
        <>
          <h2 id="tabs-heading">Settings</h2>
          <Tabs aria-labelledby="tabs-heading">
            <Tab label="Home" content={content} />
            <Tab label="Profile" content={content} />
          </Tabs>
        </>
      );
      const tablist = screen.getByRole("tablist", { name: "Settings" });
      expect(tablist).toHaveAttribute("aria-labelledby", "tabs-heading");
    });

    it.each([
      ["no-content", undefined],
      ["content", <div key="panel">Panel</div>],
    ])(
      "keeps other root props and the ref on the outermost element in %s mode",
      (_, content) => {
        const ref = React.createRef<HTMLDivElement>();
        render(
          <Tabs aria-label="Tabs" data-testid="tabs" ref={ref}>
            <Tab label="Home" content={content} />
            <Tab label="Profile" content={content} />
          </Tabs>
        );
        const outer = screen.getByTestId("tabs");
        expect(ref.current).toBe(outer);
        expect(outer).not.toHaveAttribute("aria-label");
        expect(outer).not.toHaveAttribute("role", "tablist");
      }
    );

    it("renders no aria name attributes when none is supplied", () => {
      render(
        <Tabs>
          <Tab label="Home" />
          <Tab label="Profile" />
        </Tabs>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).not.toHaveAttribute("aria-label");
      expect(tablist).not.toHaveAttribute("aria-labelledby");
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
      const dividerEl = container.querySelector(`.${tabsClasses.divider}`);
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
      expect(screen.getByRole("tablist")).toHaveClass(tabsClasses.align.center);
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
          tabsClasses.columnGap[size]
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
      const scrollBtns = container.querySelectorAll(
        `.${tabsClasses.scrollButton}`
      );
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
      const scrollBtns = container.querySelectorAll(
        `.${tabsClasses.scrollButton}`
      );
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
      const scrollBtn = container.querySelector(`.${tabsClasses.scrollButton}`);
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
      const scrollBtn = container.querySelector(`.${tabsClasses.scrollButton}`);
      await userEvent.click(scrollBtn!);
      expect(mockScrollReturn.handleScroll).toHaveBeenCalledWith("start");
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
      expect(tablist).toHaveClass(tabsClasses.align.start);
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
      // role="button". With disableScroll they must be absent, even though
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
      const scrollBtns = container.querySelectorAll(
        `.${tabsClasses.scrollButton}`
      );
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
      expect(tablist).toHaveClass(tabsClasses.align.start);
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
        tabsClasses.disableScroll.true
      );
    });
  });

  describe("Tab value edge cases", () => {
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
      expect(tabs[0]).toHaveClass(tabClasses.selected);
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
});

describe("tabsConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;
  const aligns = ["start", "center", "end"] as const;

  it.each(sizes)("matches the rendered list for size=%s", size => {
    render(
      <Tabs size={size}>
        <Tab label="Home" />
        <Tab label="Profile" />
      </Tabs>
    );
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "class",
      tabsConstruction.list({ size })
    );
  });

  it.each(aligns)("matches the rendered list for align=%s", align => {
    render(
      <Tabs align={align}>
        <Tab label="Home" />
        <Tab label="Profile" />
      </Tabs>
    );
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "class",
      tabsConstruction.list({ align })
    );
  });

  it("matches the rendered list when disableScroll is true", () => {
    render(
      <Tabs disableScroll>
        <Tab label="Home" />
        <Tab label="Profile" />
      </Tabs>
    );
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "class",
      tabsConstruction.list({ disableScroll: true })
    );
  });

  it("matches the rendered list in content mode, without root", () => {
    render(
      <Tabs>
        <Tab label="Home" content={<div>Home</div>} />
        <Tab label="Profile" content={<div>Profile</div>} />
      </Tabs>
    );
    expect(screen.getByRole("tablist")).toHaveAttribute(
      "class",
      tabsConstruction.list({ standalone: false })
    );
  });

  it("matches the rendered wrapper in no-content mode", () => {
    const { container } = render(
      <Tabs>
        <Tab label="Home" />
        <Tab label="Profile" />
      </Tabs>
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const wrapper = container.querySelector(`.${tabsClasses.wrapper}`);
    expect(wrapper).toHaveAttribute("class", tabsConstruction.wrapper);
  });

  it("matches the rendered outerContainer in content mode", () => {
    const { container } = render(
      <Tabs>
        <Tab label="Home" content={<div>Home</div>} />
        <Tab label="Profile" content={<div>Profile</div>} />
      </Tabs>
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const outerContainer = container.querySelector(`.${tabsClasses.root}`);
    expect(outerContainer).toHaveAttribute(
      "class",
      tabsConstruction.outerContainer()
    );
  });

  it("matches the rendered outerContainer when gap is 0", () => {
    const { container } = render(
      <Tabs gap={0}>
        <Tab label="Home" content={<div>Home</div>} />
        <Tab label="Profile" content={<div>Profile</div>} />
      </Tabs>
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const outerContainer = container.querySelector(`.${tabsClasses.root}`);
    expect(outerContainer).toHaveAttribute(
      "class",
      tabsConstruction.outerContainer({ gap: false })
    );
  });

  it("matches the rendered divider", () => {
    const { container } = render(
      <Tabs divider>
        <Tab label="Home" />
        <Tab label="Profile" />
      </Tabs>
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const dividerEl = container.querySelector(`.${tabsClasses.divider}`);
    expect(dividerEl).toHaveAttribute("class", tabsConstruction.divider);
  });

  it("matches the rendered tabpanel", () => {
    render(
      <Tabs>
        <Tab label="Home" content={<div>Home content</div>} />
        <Tab label="Profile" content={<div>Profile content</div>} />
      </Tabs>
    );
    expect(screen.getByRole("tabpanel")).toHaveAttribute(
      "class",
      tabsConstruction.content
    );
  });

  it("matches the rendered scroll button", () => {
    mockScrollReturn.isOverflown = true;
    mockScrollReturn.canScrollEnd = true;
    const { container } = render(
      <Tabs>
        <Tab label="Tab 1" />
        <Tab label="Tab 2" />
      </Tabs>
    );
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    const scrollBtn = container.querySelector(`.${tabsClasses.scrollButton}`);
    expect(scrollBtn).toHaveAttribute("class", tabsConstruction.scrollButton);
  });

  describe("scrollButtonContainer", () => {
    // `dir` is shared by both scroll buttons; `side` is derived from `dir`
    // and which end each button scrolls toward. Rendering both buttons at
    // once, for each `dir`, exercises all 4 `dir`×`side` compound variants.
    // Buttons render start-then-end in DOM order, matching `position` below.
    const cases = [
      { dir: "ltr" as const, position: 0, side: "left" as const },
      { dir: "ltr" as const, position: 1, side: "right" as const },
      { dir: "rtl" as const, position: 0, side: "right" as const },
      { dir: "rtl" as const, position: 1, side: "left" as const },
    ];

    it.each(cases)(
      "matches the rendered container for dir=$dir side=$side",
      ({ dir, position, side }) => {
        mockScrollReturn.isOverflown = true;
        mockScrollReturn.canScrollStart = true;
        mockScrollReturn.canScrollEnd = true;
        const { container } = render(
          <DirectionProvider dir={dir}>
            <Tabs>
              <Tab label="Tab 1" />
              <Tab label="Tab 2" />
            </Tabs>
          </DirectionProvider>
        );
        // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
        const containers = container.querySelectorAll(
          `.${tabsClasses.scrollButtonContainer.dir[dir]}`
        );
        expect(containers[position]).toHaveAttribute(
          "class",
          tabsConstruction.scrollButtonContainer({ dir, side })
        );
      }
    );
  });
});
