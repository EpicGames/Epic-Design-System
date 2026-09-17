import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 2.25c.69 0 1.25.56 1.25 1.25v10.27a2.25 2.25 0 0 1-1.809 2.207l-3.191.637V19a2.75 2.75 0 1 1-5.5 0v-2.386l-3.191-.637A2.25 2.25 0 0 1 4.25 13.77V3.5c0-.69.56-1.25 1.25-1.25zM5.75 12.75v1.02a.75.75 0 0 0 .603.736l3.795.759a.75.75 0 0 1 .602.735v3a1.25 1.25 0 1 0 2.5 0v-3a.75.75 0 0 1 .602-.735l3.796-.76a.75.75 0 0 0 .602-.735v-1.02zm0-1.5h12.5v-7.5h-6.5V6a.75.75 0 0 1-1.5 0V3.75h-1.5V8a.75.75 0 0 1-1.5 0V3.75h-1.5z"
  />
);

export const PaintBrushIcon = createIcon(path, "PaintBrushIcon");

export default PaintBrushIcon;
