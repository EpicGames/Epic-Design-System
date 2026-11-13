"use client";

import React, { lazy, Suspense, type ComponentType } from "react";
import { DirectionProvider as RadixDirectionProvider } from "@radix-ui/react-direction";
import { EDSDirectionProvider } from "../internal/direction";
import { lowDensityThemeClass } from "../theme/lowDensity.css";
import { highDensityThemeClass } from "../theme/highDensity.css";
import {
  browserLanguage,
  type LocalizationProp,
} from "../internal/localizationConfig";
import { EDSContext } from "./EDSContext";

/* eslint-disable @typescript-eslint/no-explicit-any -- Type assertion needed for React 18 compatibility - lazy() has stricter types in React 18 */
const I18nProvider = lazy(
  () =>
    import("../react-aria-imports/I18nProvider") as Promise<{
      default: ComponentType<any>;
    }>
);
/* eslint-enable @typescript-eslint/no-explicit-any */

export type EDSProviderProps = {
  /** Reading direction. */
  dir?: "ltr" | "rtl";
  /** Pass the same theme class you added to your site's root element. */
  themeClass: string | null;
  /**
   * The root of your app.
   */
  children: React.ReactNode;
  /**
   * Locale to be used in formatters (by default) and some labels.
   * You should use the same value for `lang` attribute of your root `<html>`.
   * Accepts a BCP 47 language tag (like "en-US").
   * @default navigator.language
   */
  locale?: string;
  /**
   * Global defaults for component labels.
   */
  localization?: LocalizationProp;
  /**
   * Opt-out from react-aria's localization provider and use the default browser's locale in their components (like `Calendar`).
   */
  noI18nProvider?: boolean;
};

export const EDSProvider = ({
  dir,
  themeClass,
  locale = browserLanguage,
  localization = {},
  children,
  noI18nProvider,
}: EDSProviderProps) => {
  if (dir)
    children = (
      <EDSDirectionProvider dir={dir}>
        <RadixDirectionProvider dir={dir}>{children}</RadixDirectionProvider>
      </EDSDirectionProvider>
    );

  let densityMode: "low" | "high" | null = null;
  const themeClasses = themeClass?.split(" ");
  if (themeClasses?.includes(highDensityThemeClass)) {
    densityMode = "high";
  } else if (themeClasses?.includes(lowDensityThemeClass)) {
    densityMode = "low";
  }

  return (
    <EDSContext.Provider
      value={{ themeClass, locale, localization, densityMode }}
    >
      {noI18nProvider ? (
        children
      ) : (
        <Suspense fallback={null}>
          <I18nProvider locale={locale}>{children}</I18nProvider>
        </Suspense>
      )}
    </EDSContext.Provider>
  );
};
