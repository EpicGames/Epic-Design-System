export const isNumeric = (number: string): boolean => {
  if (number.trim() === "") return false; // don't treat empty string as 0
  return isFinite(Number(number));
};

export const clamp = (min: number, max: number, val: number) =>
  Math.min(max, Math.max(min, val));

export const quantize = (val: number, step = 1) =>
  Math.round(val / step) * step;

export const snap = (val: number, step = 1, offset = 0) =>
  quantize(val - offset, step) + offset;

export const round = (value: number, decimals: number) => {
  const base = Math.pow(10, decimals);
  return Math.round(value * base) / base;
};

export const getDecimals = (value: number) => {
  if (!value) return 0;
  const splittedNumber = `${value}`.split(".");
  if (splittedNumber[1] === undefined) return 0;
  return splittedNumber[1].length;
};
