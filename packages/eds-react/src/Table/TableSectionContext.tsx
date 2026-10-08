"use client";

import React from "react";
import { type MixedLoading } from "./TableBody";

export type BaseSection = "head" | "body";
type Section = {
  section: BaseSection;
};

type TableSectionContextProps = Section & MixedLoading;

const defaultTableSectionContextProps: TableSectionContextProps = {
  section: "body",
};

const TableSectionContext = React.createContext<TableSectionContextProps>(
  defaultTableSectionContextProps
);

export type TableSectionProviderProps = React.PropsWithChildren<
  Section & MixedLoading
>;

export const TableSectionProvider: React.FC<TableSectionProviderProps> = ({
  children,
  section,
  loading,
  loadingLabel,
}) => (
  <TableSectionContext.Provider value={{ section, loading, loadingLabel }}>
    {children}
  </TableSectionContext.Provider>
);

export const useTableSection = () => React.useContext(TableSectionContext);
