import type React from "react";
import { createContext } from "react";
import { type Option } from "../ComboBox.types";

export const ListItemContext = createContext<{
  activeIndex?: number | null;
  multiple?: boolean;
  searchHighlight?: boolean;
  inputValue?: string;
  hasSelection?: boolean;
  virtualized?: boolean;
  renderListItem?: (option: Option<number | string>) => React.ReactNode;
}>({});
