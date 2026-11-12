import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.655 3.215c.802-.735 2.095-.166 2.095.922v15.726c0 1.088-1.293 1.657-2.095.922l-4.875-4.47a.25.25 0 0 0-.169-.065H3a1.75 1.75 0 0 1-1.75-1.75v-5c0-.966.784-1.75 1.75-1.75h2.611a.25.25 0 0 0 .17-.065zm5.057 4.012a.75.75 0 0 1 1.06 0 6.73 6.73 0 0 1 1.978 4.772 6.73 6.73 0 0 1-1.977 4.774.75.75 0 1 1-1.061-1.061 5.23 5.23 0 0 0 1.538-3.713 5.23 5.23 0 0 0-1.538-3.712.75.75 0 0 1 0-1.06"
  />
);

export const SpeakerMediumFilledIcon = createIcon(
  path,
  "SpeakerMediumFilledIcon"
);

export default SpeakerMediumFilledIcon;
