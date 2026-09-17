import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-3.25 12.5a.75.75 0 0 0 0 1.5h6.5a.75.75 0 0 0 0-1.5zm.375-6.402c-.69 0-1.25.683-1.25 1.527s.56 1.527 1.25 1.527 1.25-.683 1.25-1.527-.56-1.527-1.25-1.527m5.75 0c-.69 0-1.25.683-1.25 1.527s.56 1.527 1.25 1.527 1.25-.683 1.25-1.527-.56-1.527-1.25-1.527"
  />
);

export const EmojiNeutralFilledIcon = createIcon(
  path,
  "EmojiNeutralFilledIcon"
);

export default EmojiNeutralFilledIcon;
