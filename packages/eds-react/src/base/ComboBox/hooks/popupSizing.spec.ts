import { listboxStyle, popupSizing } from "./popupSizing";

const sizing = (overrides: Partial<Parameters<typeof popupSizing>[0]> = {}) =>
  popupSizing({
    menuStyle: undefined,
    defaultWidth: "300px",
    availableHeight: 500,
    virtualized: false,
    ...overrides,
  });

describe("popupSizing", () => {
  it("uses the control width and the available height when the consumer sets no size", () => {
    expect(sizing()).toEqual({
      width: "300px",
      maxHeight: "500px",
      height: "",
      minHeight: "",
      minWidth: "",
      maxWidth: "",
    });
  });

  it("takes the consumer's width, bounds and height, turning numbers into pixels", () => {
    expect(
      sizing({
        menuStyle: {
          width: 320,
          minWidth: "200px",
          maxWidth: "50vw",
          height: 180,
          minHeight: 100,
        },
      })
    ).toMatchObject({
      width: "320px",
      minWidth: "200px",
      maxWidth: "50vw",
      height: "180px",
      minHeight: "100px",
    });
  });

  it("limits a consumer max-height to the available height", () => {
    expect(sizing({ menuStyle: { maxHeight: 240 } }).maxHeight).toBe(
      "min(500px, 240px)"
    );
    expect(sizing({ menuStyle: { maxHeight: "40vh" } }).maxHeight).toBe(
      "min(500px, 40vh)"
    );
  });

  it("lets a max-height keyword replace the available-height limit", () => {
    expect(sizing({ menuStyle: { maxHeight: "none" } }).maxHeight).toBe("none");
    expect(sizing({ menuStyle: { maxHeight: "fit-content" } }).maxHeight).toBe(
      "fit-content"
    );
  });

  it("fills the height of a virtualized list unless the consumer sets one", () => {
    expect(sizing({ virtualized: true }).height).toBe("100%");
    expect(
      sizing({ virtualized: true, menuStyle: { height: 180 } }).height
    ).toBe("180px");
    expect(sizing({ virtualized: false }).height).toBe("");
  });

  it("takes the listbox's own bounds from a consumer class", () => {
    expect(
      sizing({
        listboxBounds: {
          minWidth: "260px",
          maxWidth: "480px",
          minHeight: "120px",
        },
      })
    ).toMatchObject({
      minWidth: "260px",
      maxWidth: "480px",
      minHeight: "120px",
    });
  });

  it("ignores listbox bounds that set no limit", () => {
    expect(
      sizing({
        listboxBounds: { minWidth: "0px", maxWidth: "none", minHeight: "auto" },
      })
    ).toMatchObject({ minWidth: "", maxWidth: "", minHeight: "" });
  });

  it("prefers the consumer's inline bound over the listbox's class bound", () => {
    expect(
      sizing({
        menuStyle: { minWidth: 100 },
        listboxBounds: { minWidth: "260px" },
      }).minWidth
    ).toBe("100px");
  });
});

describe("listboxStyle", () => {
  it("removes the box sizing the popup takes and keeps the other styles", () => {
    expect(
      listboxStyle({
        width: 1,
        minWidth: 1,
        maxWidth: 1,
        height: 1,
        minHeight: 1,
        maxHeight: 1,
        padding: "4px",
        color: "red",
      })
    ).toEqual({ padding: "4px", color: "red" });
  });

  it("returns nothing when the consumer sets no style", () => {
    expect(listboxStyle(undefined)).toBeUndefined();
  });
});
