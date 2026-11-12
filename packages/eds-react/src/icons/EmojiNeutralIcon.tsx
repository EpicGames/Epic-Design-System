import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5m3.25 10.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zM9.125 8.5c.621 0 1.125.616 1.125 1.375 0 .76-.504 1.375-1.125 1.375S8 10.634 8 9.875c0-.76.504-1.375 1.125-1.375m5.75 0c.621 0 1.125.616 1.125 1.375 0 .76-.504 1.375-1.125 1.375s-1.125-.616-1.125-1.375c0-.76.504-1.375 1.125-1.375"
  />
);

export const EmojiNeutralIcon = createIcon(path, "EmojiNeutralIcon");

export default EmojiNeutralIcon;
