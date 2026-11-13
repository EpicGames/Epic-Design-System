import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M9 2.25a.75.75 0 0 1 .712.513L15 18.627l2.288-6.864A.75.75 0 0 1 18 11.25h4a.75.75 0 0 1 0 1.5h-3.459l-2.83 8.487a.75.75 0 0 1-1.423 0L9 5.373l-2.288 6.864A.75.75 0 0 1 6 12.75H2a.75.75 0 0 1 0-1.5h3.459l2.83-8.487.046-.11A.75.75 0 0 1 9 2.25"
  />
);

export const WaveformIcon = createIcon(path, "WaveformIcon");

export default WaveformIcon;
