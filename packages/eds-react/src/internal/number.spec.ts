import { clamp, isNumeric, quantize, snap } from "./number";

describe("isNumeric", () => {
  it("returns true for a numeric string", () => {
    expect(isNumeric("0")).toBeTruthy();
    expect(isNumeric("123")).toBeTruthy();
    expect(isNumeric("-1.5")).toBeTruthy();
    expect(isNumeric("0x44")).toBeTruthy();
    expect(isNumeric("1e2")).toBeTruthy();
  });

  it("returns false for non-numeric string", () => {
    expect(isNumeric("one")).toBeFalsy();
    expect(isNumeric("1one1")).toBeFalsy();
    expect(isNumeric("rrogntudjuuu")).toBeFalsy();
    expect(isNumeric("NaN")).toBeFalsy();
    expect(isNumeric("Infinity")).toBeFalsy();
  });

  it("returns false for empty string", () => {
    expect(isNumeric("")).toBeFalsy();
  });
});

describe("clamp", () => {
  it("returns the same value if it's in range", () => {
    expect(clamp(0, 10, 5)).toEqual(5);
  });

  it("clamps to the lower bound", () => {
    expect(clamp(0, 10, -1)).toEqual(0);
  });

  it("clamps to the upper bound", () => {
    expect(clamp(0, 10, 11)).toEqual(10);
  });
});

describe("quantize", () => {
  it("passes through an already quantized value", () => {
    expect(quantize(3, 3)).toEqual(3);
    expect(quantize(3, 1)).toEqual(3);
    expect(quantize(3, 0.1)).toEqual(3);
  });

  it("implicitly rounds the value if step is omitted", () => {
    expect(quantize(0.01)).toEqual(0);
    expect(quantize(0.49)).toEqual(0);
    expect(quantize(0.51)).toEqual(1);
    expect(quantize(0.99)).toEqual(1);
  });

  it("quantizes the value correctly", () => {
    expect(quantize(15, 8)).toEqual(16);
  });
});

describe("snap", () => {
  it("rounds the value", () => {
    expect(snap(2.99)).toEqual(3);
    expect(snap(3)).toEqual(3);
    expect(snap(3.01)).toEqual(3);
  });

  it("implicitly quantizes if offset is 0", () => {
    expect(snap(3, 2)).toEqual(quantize(3, 2));
    expect(snap(5, 10)).toEqual(quantize(5, 10));
  });

  it("correctly offsets the value", () => {
    expect(snap(1, 2, 1)).toEqual(1);
    expect(snap(2, 2, 1)).toEqual(3);
    expect(snap(3, 2, 1)).toEqual(3);
    expect(snap(4, 2, 1)).toEqual(5);
    expect(snap(5, 2, 1)).toEqual(5);
  });
});
