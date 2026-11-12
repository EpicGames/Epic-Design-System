import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.111 2.605c.189-.293.6-.3.77.003.445.793 1.119 2.3 1.12 4.142a6 6 0 0 1-5.25 5.951v5.776c1.289-2.401 4.208-4.098 8.498-4.22a.466.466 0 0 1 .485.493c-.238 3.555-3.046 6.75-9.734 6.75l.001-.023h-.002L12 21.5q-.383-.002-.75-.017v-8.782A6 6 0 0 1 6 6.75c0-1.843.674-3.349 1.118-4.142.17-.304.582-.296.77-.003L9.75 5.5l1.83-2.846a.5.5 0 0 1 .841 0l1.83 2.846zM2.751 14.257c3.063.087 5.428.977 7 2.352v4.755c-5.078-.64-7.276-3.487-7.484-6.614a.466.466 0 0 1 .484-.493"
  />
);

export const MacroFilledIcon = createIcon(path, "MacroFilledIcon");

export default MacroFilledIcon;
