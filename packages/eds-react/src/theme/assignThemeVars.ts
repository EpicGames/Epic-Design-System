// eslint-disable-next-line @typescript-eslint/no-restricted-imports
import { assignInlineVars } from "@vanilla-extract/dynamic";
import { themeVars as edsThemeVars, type ThemeVars } from "./themeVars.css";

export const assignThemeVars = (
  getVars: (themeVars: ThemeVars) => Record<string, string>
) => assignInlineVars(getVars(edsThemeVars));
