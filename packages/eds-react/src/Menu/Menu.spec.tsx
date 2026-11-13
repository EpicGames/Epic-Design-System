import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import SlidersHorizontalIcon from "@epicgames/eds-react/icons/SlidersHorizontalIcon";
import EllipsisHorizontalIcon from "@epicgames/eds-react/icons/EllipsisHorizontalIcon";
import PencilIcon from "@epicgames/eds-react/icons/PencilIcon";
import SlashCircleIcon from "@epicgames/eds-react/icons/SlashCircleIcon";
import Button from "@epicgames/eds-react/Button";
import { commonTests } from "../../../../tests/common-test-utils";
import { themeVars } from "../theme/themeVars.css";
import { Menu } from "./Menu";
import { MenuItem } from "./MenuItem";
import { MenuSection } from "./MenuSection";

const template = () => (
  <Menu
    trigger={
      <Button
        variant="outline"
        icon={<EllipsisHorizontalIcon />}
        aria-label="Show more options"
      />
    }
  >
    <MenuSection>
      <MenuItem icon={<PencilIcon />} disabled>
        Edit
      </MenuItem>
      <MenuItem icon={<SlidersHorizontalIcon />}>Manage restrictions</MenuItem>
      <MenuItem icon={<SlashCircleIcon />} color="critical">
        Block
      </MenuItem>
    </MenuSection>
  </Menu>
);

commonTests(template(), {
  play: async () =>
    await userEvent.click(
      screen.getByRole("button", {
        name: "Show more options",
      })
    ),
  noRootRefTest: true,
});

describe("Menu trigger", () => {
  it("opens the menu and reveals its items on trigger click", async () => {
    const user = userEvent.setup();
    render(template());

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Show more options" }));

    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(
      screen.getByRole("menuitem", { name: "Manage restrictions" })
    ).toBeInTheDocument();
  });
});

describe("Menu className", () => {
  it("applies className to the menu element", async () => {
    const user = userEvent.setup();
    render(
      <Menu
        className="consumer-menu"
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Show more options"
          />
        }
      >
        <MenuSection>
          <MenuItem id="edit">Edit</MenuItem>
        </MenuSection>
      </Menu>
    );
    await user.click(screen.getByRole("button", { name: "Show more options" }));

    expect(screen.getByRole("menu")).toHaveClass("consumer-menu");
  });
});

describe("MenuItem with submenu", () => {
  const submenuTemplate = () => (
    <Menu
      trigger={
        <Button
          variant="outline"
          icon={<EllipsisHorizontalIcon />}
          aria-label="Show more options"
        />
      }
    >
      <MenuSection>
        <MenuItem id="add-to-cart">Add to cart</MenuItem>
        <MenuItem
          id="share"
          submenu={
            <MenuSection>
              <MenuItem id="facebook" href="#">
                Facebook
              </MenuItem>
              <MenuItem id="x-twitter" href="#">
                X (Twitter)
              </MenuItem>
            </MenuSection>
          }
        >
          Share
        </MenuItem>
        <MenuItem id="report">Report</MenuItem>
      </MenuSection>
    </Menu>
  );

  it("opens submenu on hover", async () => {
    const user = userEvent.setup();
    render(submenuTemplate());

    await user.click(screen.getByRole("button", { name: "Show more options" }));

    const shareItem = screen.getByText("Share");
    await user.hover(shareItem);

    // Wait for submenu to appear (default 200ms delay)
    await screen.findByText("Facebook", {}, { timeout: 500 });
    expect(screen.getByText("X (Twitter)")).toBeInTheDocument();
  });
});

describe("MenuItem with description", () => {
  it("renders description text", async () => {
    const user = userEvent.setup();
    render(
      <Menu
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Show more options"
          />
        }
      >
        <MenuSection>
          <MenuItem description="Edit the current item">Edit</MenuItem>
        </MenuSection>
      </Menu>
    );

    await user.click(screen.getByRole("button", { name: "Show more options" }));
    expect(screen.getByText("Edit the current item")).toBeInTheDocument();
  });
});

describe("MenuItem with endAdornment", () => {
  it("renders endAdornment when no submenu", async () => {
    const user = userEvent.setup();
    render(
      <Menu
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Show more options"
          />
        }
      >
        <MenuSection>
          <MenuItem endAdornment={<span data-testid="end-adorn">!</span>}>
            Edit
          </MenuItem>
        </MenuSection>
      </Menu>
    );

    await user.click(screen.getByRole("button", { name: "Show more options" }));
    expect(screen.getByTestId("end-adorn")).toBeInTheDocument();
  });
});

describe("MenuItem with counter", () => {
  it("renders counter element", async () => {
    const user = userEvent.setup();
    render(
      <Menu
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Show more options"
          />
        }
      >
        <MenuSection>
          <MenuItem counter={<span data-testid="counter">3</span>}>
            Notifications
          </MenuItem>
        </MenuSection>
      </Menu>
    );

    await user.click(screen.getByRole("button", { name: "Show more options" }));
    expect(screen.getByTestId("counter")).toBeInTheDocument();
  });
});

describe("MenuItem onAction", () => {
  it("calls onAction when item is clicked", async () => {
    const onAction = jest.fn();
    const user = userEvent.setup();
    render(
      <Menu
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Show more options"
          />
        }
        onAction={onAction}
      >
        <MenuSection>
          <MenuItem id="edit">Edit</MenuItem>
        </MenuSection>
      </Menu>
    );

    await user.click(screen.getByRole("button", { name: "Show more options" }));
    await user.click(screen.getByText("Edit"));
    expect(onAction).toHaveBeenCalledWith("edit");
  });

  it("forwards only the item id to the menu-level onAction", async () => {
    // react-aria-components 1.21 calls onAction as (key, value); the public contract is (id).
    const onAction = jest.fn();
    const user = userEvent.setup();
    render(
      <Menu
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Show more options"
          />
        }
        onAction={onAction}
      >
        <MenuSection>
          <MenuItem id="edit">Edit</MenuItem>
        </MenuSection>
      </Menu>
    );

    await user.click(screen.getByRole("button", { name: "Show more options" }));
    await user.click(screen.getByText("Edit"));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onAction.mock.calls[0]).toHaveLength(1);
  });
});

describe("MenuItem href forwarding", () => {
  const openMenu = (item: React.ReactNode) => (
    <Menu
      trigger={
        <Button
          variant="outline"
          icon={<EllipsisHorizontalIcon />}
          aria-label="Show more options"
        />
      }
    >
      <MenuSection>{item}</MenuSection>
    </Menu>
  );

  it("does not forward an undefined href to the DOM", async () => {
    const user = userEvent.setup();
    const isHrefWarning = (args: unknown[]) =>
      args.some(
        arg => typeof arg === "string" && arg.includes("was passed to the href")
      );
    // Suppress only the empty-href warning so unrelated console errors still
    // surface (and would fail other assertions) instead of being silenced.
    const originalError = console.error;
    const errorSpy = jest
      .spyOn(console, "error")
      .mockImplementation((...args) => {
        if (!isHrefWarning(args)) {
          originalError(...args);
        }
      });

    render(openMenu(<MenuItem href={undefined}>Profile</MenuItem>));
    await user.click(screen.getByRole("button", { name: "Show more options" }));

    const item = screen.getByRole("menuitem", { name: "Profile" });
    expect(item).not.toHaveAttribute("href");

    const emptyHrefWarning = errorSpy.mock.calls.some(isHrefWarning);
    expect(emptyHrefWarning).toBe(false);

    errorSpy.mockRestore();
  });

  it("renders an anchor carrying a real href", async () => {
    const user = userEvent.setup();

    render(openMenu(<MenuItem href="https://example.test">Docs</MenuItem>));
    await user.click(screen.getByRole("button", { name: "Show more options" }));

    const item = screen.getByRole("menuitem", { name: "Docs" });
    expect(item.tagName).toBe("A");
    expect(item).toHaveAttribute("href", "https://example.test");
  });
});

describe("Menu multi-select", () => {
  const multiSelectMenu = (props?: {
    onSelectionChange?: (keys: "all" | Set<string | number>) => void;
    defaultSelectedKeys?: Iterable<string | number>;
  }) => (
    <Menu
      selectionMode="multiple"
      defaultSelectedKeys={props?.defaultSelectedKeys}
      onSelectionChange={props?.onSelectionChange}
      trigger={
        <Button
          variant="outline"
          icon={<EllipsisHorizontalIcon />}
          aria-label="Filter"
        />
      }
    >
      <MenuSection>
        <MenuItem id="action">Action</MenuItem>
        <MenuItem id="rpg">RPG</MenuItem>
        <MenuItem id="strategy">Strategy</MenuItem>
      </MenuSection>
    </Menu>
  );

  const openMenu = async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Filter" }));
    return user;
  };

  it("keeps multiple items selected at the same time", async () => {
    render(multiSelectMenu());
    const user = await openMenu();

    await user.click(screen.getByRole("menuitemcheckbox", { name: "Action" }));
    await user.click(screen.getByRole("menuitemcheckbox", { name: "RPG" }));

    expect(
      screen.getByRole("menuitemcheckbox", { name: "Action" })
    ).toBeChecked();
    expect(screen.getByRole("menuitemcheckbox", { name: "RPG" })).toBeChecked();
  });

  it("reports every selected key through onSelectionChange", async () => {
    const onSelectionChange = jest.fn<void, ["all" | Set<string | number>]>();
    render(
      multiSelectMenu({ onSelectionChange, defaultSelectedKeys: ["action"] })
    );
    const user = await openMenu();

    await user.click(screen.getByRole("menuitemcheckbox", { name: "RPG" }));

    expect(onSelectionChange).toHaveBeenCalledTimes(1);
    // react-aria passes a Selection (a Set subclass with extra keys), so compare
    // membership rather than strict structural equality against a plain Set.
    const keys = onSelectionChange.mock.calls[0][0];
    expect(keys).not.toBe("all");
    expect([...(keys as Set<string | number>)].sort()).toEqual([
      "action",
      "rpg",
    ]);
  });

  it("exposes menuitemcheckbox role with aria-checked that toggles", async () => {
    render(multiSelectMenu());
    const user = await openMenu();

    const action = screen.getByRole("menuitemcheckbox", { name: "Action" });
    expect(action).not.toBeChecked();

    await user.click(action);
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Action" })
    ).toBeChecked();

    await user.click(screen.getByRole("menuitemcheckbox", { name: "Action" }));
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Action" })
    ).not.toBeChecked();
  });

  it("renders menuitemcheckbox items only in multiple mode", async () => {
    const user = userEvent.setup();

    // Multiple mode -> menuitemcheckbox role
    const { unmount } = render(multiSelectMenu());
    await user.click(screen.getByRole("button", { name: "Filter" }));
    expect(screen.getAllByRole("menuitemcheckbox")).toHaveLength(3);
    expect(screen.queryAllByRole("menuitem")).toHaveLength(0);
    unmount();

    // No selection mode -> plain menuitem role, no checkbox semantics
    render(
      <Menu
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Filter"
          />
        }
      >
        <MenuSection>
          <MenuItem id="action">Action</MenuItem>
          <MenuItem id="rpg">RPG</MenuItem>
        </MenuSection>
      </Menu>
    );
    await user.click(screen.getByRole("button", { name: "Filter" }));
    expect(screen.queryAllByRole("menuitemcheckbox")).toHaveLength(0);
    expect(screen.getAllByRole("menuitem")).toHaveLength(2);
  });

  it("does not toggle a disabled multi-select item", async () => {
    const onSelectionChange = jest.fn();
    const user = userEvent.setup();
    render(
      <Menu
        selectionMode="multiple"
        onSelectionChange={onSelectionChange}
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Filter"
          />
        }
      >
        <MenuSection>
          <MenuItem id="action">Action</MenuItem>
          <MenuItem id="rpg" disabled>
            RPG
          </MenuItem>
        </MenuSection>
      </Menu>
    );
    await user.click(screen.getByRole("button", { name: "Filter" }));

    await user.click(screen.getByRole("menuitemcheckbox", { name: "RPG" }));
    expect(onSelectionChange).not.toHaveBeenCalled();
  });

  it("does not render checkboxes for submenu items of a multi-select menu", async () => {
    const user = userEvent.setup();
    render(
      <Menu
        selectionMode="multiple"
        trigger={
          <Button
            variant="outline"
            icon={<EllipsisHorizontalIcon />}
            aria-label="Filter"
          />
        }
      >
        <MenuSection>
          <MenuItem id="action">Action</MenuItem>
          <MenuItem
            id="more"
            submenu={
              <MenuSection>
                <MenuItem id="sub-a">Sub A</MenuItem>
                <MenuItem id="sub-b">Sub B</MenuItem>
              </MenuSection>
            }
          >
            More
          </MenuItem>
        </MenuSection>
      </Menu>
    );
    await user.click(screen.getByRole("button", { name: "Filter" }));

    // Top-level items are multi-select checkboxes.
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Action" })
    ).toBeInTheDocument();

    // Open the submenu; its BaseMenu has no selectionMode, so react-aria reports
    // selectionMode="none" to the items and they render as plain menuitems with
    // no checkbox affordance.
    await user.hover(screen.getByText("More"));
    // Submenu items render as plain menuitems...
    expect(
      await screen.findByRole("menuitem", { name: "Sub A" }, { timeout: 500 })
    ).toBeInTheDocument();
    // ...and never as multi-select checkboxes.
    expect(
      screen.queryByRole("menuitemcheckbox", { name: "Sub A" })
    ).not.toBeInTheDocument();
  });
});

// Spec: adornment-icon-sizing, "Stable MenuItem icon sizing reaches EDS
// icons only".
describe("MenuItem icon sizing", () => {
  let errorSpy: jest.SpyInstance;
  beforeEach(() => {
    errorSpy = jest.spyOn(console, "error").mockImplementation();
  });
  afterEach(() => {
    errorSpy.mockRestore();
  });

  // Only React prop warnings; unrelated validation logs are out of scope.
  const propWarnings = () =>
    (errorSpy.mock.calls as unknown[][])
      .map(args => args.map(String).join(" "))
      .filter(msg => /_sizeVar|React\.Fragment|does not recognize/.test(msg));

  const Forwarding = (props: React.ComponentProps<"span">) => (
    <span data-testid="icon-element" {...props} />
  );

  const received: Record<string, unknown>[] = [];
  const SpyIcon = (props: Record<string, unknown>) => {
    received.push(props);
    return <svg data-testid="spy-icon" />;
  };
  SpyIcon.displayName = "SpyIcon";

  const renderOpen = async (icon: React.ReactElement) => {
    const user = userEvent.setup();
    render(
      <Menu trigger={<Button>Open</Button>}>
        <MenuSection>
          <MenuItem id="lt" icon={icon}>
            Less Than
          </MenuItem>
        </MenuSection>
      </Menu>
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
  };

  it("does not pass _sizeVar to a non-icon element", async () => {
    await renderOpen(<Forwarding>x</Forwarding>);
    expect(screen.getByTestId("icon-element")).not.toHaveAttribute("_sizeVar");
    expect(propWarnings()).toEqual([]);
  });

  it("renders a Fragment icon without prop warnings", async () => {
    await renderOpen(<>{"<"}</>);
    expect(screen.getByRole("menuitem")).toHaveTextContent("<Less Than");
    expect(propWarnings()).toEqual([]);
  });

  it("still passes _sizeVar to an EDS icon", async () => {
    received.length = 0;
    await renderOpen(<SpyIcon />);
    expect(screen.getByTestId("spy-icon")).toBeInTheDocument();
    expect(received.at(-1)?._sizeVar).toEqual(
      themeVars.selection.adornmentNext
    );
  });
});
