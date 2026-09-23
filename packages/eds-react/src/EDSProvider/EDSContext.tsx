import React from "react";
import {
  browserLanguage,
  type LocalizationProp,
} from "../internal/localizationConfig";

export const EDSContext = React.createContext<{
  themeClass: string | null;
  locale: string;
  densityMode: "low" | "high" | null;
  localization: LocalizationProp;
}>({
  densityMode: null,
  themeClass: "",
  locale: browserLanguage,
  localization: {},
});

/** @internal */
export const useThemeClass = () => React.useContext(EDSContext)?.themeClass;

/** @internal */
export const useDensityMode = () => React.useContext(EDSContext)?.densityMode;

export const useLocale = () => React.useContext(EDSContext)?.locale;
