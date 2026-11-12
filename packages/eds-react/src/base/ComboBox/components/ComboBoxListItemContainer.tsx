import { type Virtualizer } from "@tanstack/react-virtual";
import React from "react";
import { virtualizationContainer as virtualizationContainerClass } from "../1-ComboBox.css";
import { ListItemContext } from "./ListItemContext";

const ComboBoxListItemContainer = ({
  children,
  virtualizer,
  ...ctxProps
}: {
  activeIndex: number | null;
  multiple?: boolean;
  searchHighlight?: boolean;
  inputValue: string;
  hasSelection: boolean;
  children: React.ReactNode;
  virtualizer: Virtualizer<HTMLElement, Element> | false;
}) => {
  return (
    <ListItemContext.Provider
      value={{ ...ctxProps, virtualized: !!virtualizer }}
    >
      {virtualizer ? (
        <div
          className={virtualizationContainerClass}
          style={{
            height: virtualizer.getTotalSize(),
          }}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </ListItemContext.Provider>
  );
};

export default ComboBoxListItemContainer;
