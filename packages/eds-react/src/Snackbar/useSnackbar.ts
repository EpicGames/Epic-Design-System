import { useContext } from "react";
import { SnackbarContext, type SnackbarStatus } from "./SnackbarContext";

export const useSnackbar = (): SnackbarStatus => {
  const context = useContext(SnackbarContext);
  if (context) return context;
  throw new Error(
    "`useSnackbar()` must be used within a `<SnackbarProvider />`"
  );
};
