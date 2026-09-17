import { type BaseIndex } from "./TableStateContext";

export const rowCellTag = (index: BaseIndex) => `row-cell-${index}`;
export const columnCellTag = (index: BaseIndex) => `column-cell-${index}`;
