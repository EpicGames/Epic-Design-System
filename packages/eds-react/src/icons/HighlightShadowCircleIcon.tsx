import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 0 0-.855 16.455l-.101-.1a.75.75 0 0 1 1.06-1.061l.927.926a.8.8 0 0 1 .138.196 8 8 0 0 0 1.557-.38l-2.735-2.734a.75.75 0 0 1 1.06-1.06l3.125 3.122a8 8 0 0 0 1.102-.775l-3.598-3.6a.75.75 0 0 1 1.06-1.06l3.6 3.6q.43-.52.774-1.104l-3.123-3.123a.75.75 0 0 1 1.06-1.06l2.735 2.733q.264-.75.38-1.558a.8.8 0 0 1-.196-.137l-.926-.925a.75.75 0 0 1 1.06-1.061l.101.1A8.25 8.25 0 0 0 12 3.75m0 1.5a.75.75 0 0 1 0 1.5A5.25 5.25 0 0 0 6.75 12a.75.75 0 0 1-1.5 0A6.75 6.75 0 0 1 12 5.25"
  />
);

export const HighlightShadowCircleIcon = createIcon(
  path,
  "HighlightShadowCircleIcon"
);

export default HighlightShadowCircleIcon;
