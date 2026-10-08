import React from "react";
import userEvent from "@testing-library/user-event";
import { render, screen, act } from "@testing-library/react";
import { axe } from "jest-axe";
import { EDSProvider } from "../EDSProvider";
import {
  type TableProps,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableColumn,
  TableCell,
} from ".";

/** Minimal two-column table used by the scroll-region suites. */
const tableFixture = (props: Partial<TableProps> = {}) => (
  <Table {...props}>
    <TableHead>
      <TableRow>
        <TableColumn>Name</TableColumn>
        <TableColumn>Value</TableColumn>
      </TableRow>
    </TableHead>
    <TableBody>
      <TableRow>
        <TableCell>Alice</TableCell>
        <TableCell>1</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

/** The region is opt-in, so the suites that exercise it turn it on. */
const scrollRegionTable = (props: Partial<TableProps> = {}) =>
  tableFixture({ scrollable: true, ...props });

/* eslint-disable testing-library/no-node-access */
const getScrollRegion = () => screen.getByRole("treegrid").parentElement!;
/* eslint-enable testing-library/no-node-access */

describe("Public API placement", () => {
  it("resolves the forwarded ref to the table element, not the scroll region", () => {
    const ref = React.createRef<HTMLTableElement>();
    render(scrollRegionTable({ ref }));

    expect(ref.current).toBe(screen.getByRole("treegrid"));
    expect(ref.current?.tagName).toBe("TABLE");
  });

  it("resolves the forwarded ref to the table element with scrollable={false}", () => {
    const ref = React.createRef<HTMLTableElement>();
    render(scrollRegionTable({ ref, scrollable: false }));

    expect(ref.current).toBe(screen.getByRole("treegrid"));
  });

  it("applies className, style and id to the table element", () => {
    render(
      scrollRegionTable({
        className: "TEST_CLASS",
        style: { background: "peachpuff" },
        id: "TEST_ID",
      })
    );

    const table = screen.getByRole("treegrid");
    expect(table).toHaveClass("TEST_CLASS");
    expect(table).toHaveStyle({ background: "peachpuff" });
    expect(table).toHaveAttribute("id", "TEST_ID");

    // None of them leak onto the scroll region.
    const region = getScrollRegion();
    expect(region).not.toHaveClass("TEST_CLASS");
    expect(region).not.toHaveAttribute("id");
  });
});

describe("Scroll region is opt-in", () => {
  it("renders the table as the root element by default", () => {
    const { container } = render(tableFixture());

    const table = screen.getByRole("treegrid");
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstElementChild).toBe(table);
    // eslint-disable-next-line testing-library/no-node-access
    expect(table.parentElement).toBe(container);
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.children).toHaveLength(1);
  });

  it("adds no tab stop and no region by default", () => {
    render(tableFixture());

    const table = screen.getByRole("treegrid");
    // eslint-disable-next-line testing-library/no-node-access
    expect(table.parentElement).not.toHaveAttribute("tabindex");
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  it("ignores scrollRegionLabel while the region is off", () => {
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    const { container } = render(
      tableFixture({ scrollRegionLabel: "Product data" })
    );

    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
    expect(container.querySelector("[aria-label]")).toBeNull();
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("renders the same DOM for scrollable={false} as for the default", () => {
    // `useId` values differ between renders, so normalise them away.
    const normalize = (html: string) =>
      html.replace(/\bid="[^"]*"/g, 'id="ID"');

    const { container: byDefault, unmount } = render(tableFixture());
    const defaultHtml = normalize(byDefault.innerHTML);
    unmount();

    const { container: explicit } = render(
      tableFixture({ scrollable: false, scrollRegionLabel: "Product data" })
    );

    expect(normalize(explicit.innerHTML)).toBe(defaultHtml);
  });

  it("renders the scroll region when scrollable is enabled", () => {
    const { container } = render(tableFixture({ scrollable: true }));

    const table = screen.getByRole("treegrid");
    const region = getScrollRegion();
    expect(region.tagName).toBe("DIV");
    expect(region).toContainElement(table);
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstElementChild).toBe(region);
  });
});

describe("Scroll region", () => {
  it("exposes no role and no accessible name when unlabelled", () => {
    render(scrollRegionTable());

    const region = getScrollRegion();
    expect(region).not.toHaveAttribute("role");
    expect(region).not.toHaveAttribute("aria-label");
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  it("does not log a DevConsole error when the label is omitted", () => {
    const errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    render(scrollRegionTable());

    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("exposes a named region when scrollRegionLabel is provided", () => {
    render(scrollRegionTable({ scrollRegionLabel: "Product data" }));

    const region = screen.getByRole("region", { name: "Product data" });
    expect(region).toBe(getScrollRegion());
  });

  it("names the region from EDSProvider localization", () => {
    render(
      <EDSProvider
        noI18nProvider
        localization={{ Table: { scrollRegionLabel: "Global label" } }}
      >
        {scrollRegionTable()}
      </EDSProvider>
    );

    expect(
      screen.getByRole("region", { name: "Global label" })
    ).toBeInTheDocument();
  });

  it("lets the instance prop win over the provider string", () => {
    render(
      <EDSProvider
        noI18nProvider
        localization={{ Table: { scrollRegionLabel: "Global label" } }}
      >
        {scrollRegionTable({ scrollRegionLabel: "Instance label" })}
      </EDSProvider>
    );

    expect(
      screen.getByRole("region", { name: "Instance label" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("region", { name: "Global label" })
    ).not.toBeInTheDocument();
  });

  it("does not spread the new props onto the table element", () => {
    render(scrollRegionTable({ scrollRegionLabel: "Product data" }));

    const table = screen.getByRole("treegrid");
    expect(table).not.toHaveAttribute("scrollable");
    expect(table).not.toHaveAttribute("scrollRegionLabel");
    expect(table).not.toHaveAttribute("aria-label", "Product data");
  });
});

describe("Scroll region tab stop", () => {
  // jsdom never lays out, so `scrollWidth`/`clientWidth` are always 0 and the
  // overflow branch can only be exercised by stubbing them and driving the
  // ResizeObserver callback by hand.
  const originalResizeObserver = global.ResizeObserver;
  let resizeCallbacks: Array<() => void> = [];

  beforeAll(() => {
    global.ResizeObserver = class {
      constructor(callback: () => void) {
        resizeCallbacks.push(callback);
      }
      observe = jest.fn();
      unobserve = jest.fn();
      disconnect = jest.fn();
    } as unknown as typeof ResizeObserver;
  });

  afterAll(() => {
    global.ResizeObserver = originalResizeObserver;
  });

  beforeEach(() => {
    resizeCallbacks = [];
  });

  const setDimensions = (
    element: HTMLElement,
    scrollWidth: number,
    clientWidth: number
  ) => {
    Object.defineProperty(element, "scrollWidth", {
      value: scrollWidth,
      configurable: true,
    });
    Object.defineProperty(element, "clientWidth", {
      value: clientWidth,
      configurable: true,
    });
  };

  const notifyResize = () =>
    act(() => {
      for (const callback of resizeCallbacks) callback();
    });

  it("adds no tab stop while the table fits", () => {
    render(scrollRegionTable());

    const region = getScrollRegion();
    setDimensions(region, 100, 100);
    notifyResize();

    expect(region).not.toHaveAttribute("tabindex");
  });

  it("becomes focusable once the table overflows", () => {
    render(scrollRegionTable());

    const region = getScrollRegion();
    expect(region).not.toHaveAttribute("tabindex");

    setDimensions(region, 500, 100);
    notifyResize();

    expect(region).toHaveAttribute("tabindex", "0");
  });

  it("stops being focusable when the table fits again", () => {
    render(scrollRegionTable());

    const region = getScrollRegion();
    setDimensions(region, 500, 100);
    notifyResize();
    expect(region).toHaveAttribute("tabindex", "0");

    setDimensions(region, 100, 100);
    notifyResize();
    expect(region).not.toHaveAttribute("tabindex");
  });

  it("is reachable by keyboard while overflowing", async () => {
    render(scrollRegionTable());

    const region = getScrollRegion();
    setDimensions(region, 500, 100);
    notifyResize();

    await userEvent.tab();
    expect(region).toHaveFocus();
  });

  it("does not oscillate when the observer fires repeatedly", () => {
    render(scrollRegionTable());

    const region = getScrollRegion();
    const classNameWhileFitting = region.className;

    setDimensions(region, 500, 100);
    for (let i = 0; i < 5; i++) notifyResize();

    // The overflow flag only drives non-layout attributes, so repeated
    // measurement cannot feed back into itself.
    expect(region).toHaveAttribute("tabindex", "0");
    expect(region.className).toBe(classNameWhileFitting);
  });

  it("keeps the label and role stable across the overflow transition", () => {
    render(scrollRegionTable({ scrollRegionLabel: "Product data" }));

    const region = getScrollRegion();
    setDimensions(region, 500, 100);
    notifyResize();
    expect(region).toHaveAttribute("role", "region");
    expect(region).toHaveAttribute("aria-label", "Product data");

    setDimensions(region, 100, 100);
    notifyResize();
    expect(region).toHaveAttribute("role", "region");
    expect(region).toHaveAttribute("aria-label", "Product data");
  });

  it("adds no tab stop by default even when the table overflows", () => {
    render(tableFixture());

    const table = screen.getByRole("treegrid");
    setDimensions(table, 500, 100);
    notifyResize();

    // eslint-disable-next-line testing-library/no-node-access
    expect(table.parentElement).not.toHaveAttribute("tabindex");
  });
});

describe("Scroll region a11y", () => {
  it("has no violations when unlabelled", async () => {
    const { container } = render(scrollRegionTable());
    expect(await axe(container)).toHaveNoViolations();
  });

  it("has no violations when labelled", async () => {
    const { container } = render(
      scrollRegionTable({ scrollRegionLabel: "Product data" })
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it("has no violations with the region off", async () => {
    const { container } = render(tableFixture());
    expect(await axe(container)).toHaveNoViolations();
  });
});
