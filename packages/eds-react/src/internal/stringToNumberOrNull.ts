export const stringToNumberOrNull = (
  value: string | number | null
): number | null => {
  // @ts-ignore
  if (typeof value === "string" || value instanceof String) {
    let numberValue: number | null = parseFloat(value as string);
    if (isNaN(numberValue)) numberValue = null;
    return numberValue;
  }
  return value;
};
