import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.55 4.25c1.12 0 1.68 0 2.108.218a2 2 0 0 1 .874.874c.218.428.218.988.218 2.108v5.366c0 .438 0 .658-.046.867q-.06.278-.195.529c-.101.188-.244.354-.53.686l-6.233 7.274a1.656 1.656 0 0 1-2.784-1.717L11.25 15H6.105c-1.548 0-2.321 0-2.82-.325a2 2 0 0 1-.858-1.235c-.13-.58.14-1.306.679-2.756l1.619-4.35c.28-.751.42-1.127.662-1.403a2 2 0 0 1 .79-.55c.344-.131.746-.131 1.547-.131zm5.45 0a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 .75-.75"
  />
);

export const ThumbDownFilledIcon = createIcon(path, "ThumbDownFilledIcon");

export default ThumbDownFilledIcon;
