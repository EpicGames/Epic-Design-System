export const remToPx = (remString: string) => {
  const rem = parseFloat(remString);
  try {
    const rootFontSize = parseFloat(
      getComputedStyle(document.documentElement).fontSize
    );
    if (isNaN(rootFontSize)) {
      return rem * 16; // Fallback to 16px
    }
    return rem * rootFontSize;
  } catch {
    return rem * 16; // Fallback to 16px
  }
};
