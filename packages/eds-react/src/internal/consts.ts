/** Component z-indexes */
const maxZIndex = Math.pow(2, 31) - 1;
const userReservedLayers = 1000;
const edsMaxZIndex = maxZIndex - userReservedLayers;

export const tooltipZIndex = edsMaxZIndex - 1;
export const snackbarZIndex = tooltipZIndex - 1;
export const menuZIndex = snackbarZIndex - 1;
export const comboBoxMenuZIndex = menuZIndex;
export const modalZIndex = menuZIndex - 1;

export const zIndexes = {
  comboBoxMenu: comboBoxMenuZIndex,
  max: maxZIndex, // Use if you need to have something on top of all EDS components.
  menu: menuZIndex,
  modal: modalZIndex,
  snackbar: snackbarZIndex,
  tooltip: tooltipZIndex,
};
