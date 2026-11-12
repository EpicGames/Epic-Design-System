import type { MouseEventHandler } from "react";

export const getDisabledClickHandlers: <E = HTMLDivElement>(
  disabled?: boolean
) => {
  onClick?: MouseEventHandler<E>;
  onContextMenu?: MouseEventHandler<E>;
  onMouseDown?: MouseEventHandler<E>;
  onMouseUp?: MouseEventHandler<E>;
} = disabled =>
  disabled
    ? {
        onClick: e => {
          e.preventDefault();
          e.stopPropagation();
        },
        onContextMenu: e => {
          e.preventDefault();
          e.stopPropagation();
        },
        onMouseDown: e => {
          e.preventDefault();
          e.stopPropagation();
        },
        onMouseUp: e => {
          e.preventDefault();
          e.stopPropagation();
        },
      }
    : {};
