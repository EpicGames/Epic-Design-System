import { getScrollPosition } from "./getScrollPosition";

describe("getScrollPosition", () => {
  it("returns 'top' when scrollTop is 0", () => {
    const result = getScrollPosition({
      scrollTop: 0,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("top");
  });

  it("returns 'top' when scrollTop is less than 4", () => {
    const result = getScrollPosition({
      scrollTop: 3,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("top");
  });

  it("returns 'middle' when scrollTop is at threshold (4px)", () => {
    const result = getScrollPosition({
      scrollTop: 4,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("middle");
  });

  it("returns 'top' when scrollTop is just below threshold (3px)", () => {
    const result = getScrollPosition({
      scrollTop: 3,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("top");
  });

  it("returns 'middle' when scrolled in the middle", () => {
    const result = getScrollPosition({
      scrollTop: 250,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("middle");
  });

  it("returns 'bottom' when scrolled to the end", () => {
    const result = getScrollPosition({
      scrollTop: 500,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("bottom");
  });

  it("returns 'bottom' when within 4px of bottom", () => {
    const result = getScrollPosition({
      scrollTop: 497,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("bottom");
  });

  it("returns 'middle' when just above bottom threshold", () => {
    const result = getScrollPosition({
      scrollTop: 495,
      scrollHeight: 1000,
      clientHeight: 500,
    });
    expect(result).toBe("middle");
  });

  it("handles small content correctly", () => {
    const result = getScrollPosition({
      scrollTop: 0,
      scrollHeight: 100,
      clientHeight: 100,
    });
    // When content exactly fits, scrollTop is 0 which is < 4, so it returns "top"
    expect(result).toBe("top");
  });
});
