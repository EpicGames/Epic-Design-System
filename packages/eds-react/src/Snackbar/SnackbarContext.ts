"use client";

import React from "react";
import type { SnackbarProps } from "./Snackbar";

type SnackbarHookProps = Omit<SnackbarProps, "id">;

export type SnackbarStatus = {
  /** Dispatch a neutral snackbar and get its ID in return. */
  neutral: (props: SnackbarHookProps) => string;
  /** Dispatch a success snackbar and get its ID in return. */
  success: (props: SnackbarHookProps) => string;
  /** Dispatch a warning snackbar and get its ID in return. */
  warning: (props: SnackbarHookProps) => string;
  /** Dispatch a critical snackbar and get its ID in return. */
  critical: (props: SnackbarHookProps) => string;
};

export const SnackbarContext = React.createContext<SnackbarStatus | null>(null);
