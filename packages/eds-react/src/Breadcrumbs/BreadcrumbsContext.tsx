"use client";

import React from "react";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("BreadcrumbsContext");

export type BreadcrumbsContextProps = {
  /**
   * The variant of the link
   * @default "primary"
   */
  variant?: "primary" | "secondary";
  /**
   * The size of the link
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Whether the link is underlined.
   */
  underlined?: boolean;
};

const BreadcrumbsContext = React.createContext<BreadcrumbsContextProps>({});

export const BreadcrumbsProvider = BreadcrumbsContext.Provider;

export const useBreadcrumbs = () => {
  const context = React.useContext(BreadcrumbsContext);

  if (context === undefined) {
    logger.warn(
      `useBreadcrumbs returned is 'undefined'. Seems you forgot to wrap the components in "<Breadcrumbs />" `
    );
  }

  return context;
};
