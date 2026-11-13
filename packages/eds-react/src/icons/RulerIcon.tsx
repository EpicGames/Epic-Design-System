import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.409 2.53a2.25 2.25 0 0 1 3.181 0l2.88 2.879a2.25 2.25 0 0 1 0 3.182L8.59 21.47a2.25 2.25 0 0 1-3.181 0l-2.88-2.88a2.25 2.25 0 0 1 0-3.181zm2.121 1.06a.75.75 0 0 0-1.06 0L15.06 5l.97.97a.75.75 0 1 1-1.06 1.06L14 6.06 12.06 8l.97.97a.75.75 0 1 1-1.06 1.06L11 9.06 9.06 11l.97.97a.75.75 0 1 1-1.06 1.06L8 12.06 6.06 14l.97.97a.75.75 0 1 1-1.06 1.06L5 15.06l-1.41 1.41a.75.75 0 0 0 0 1.06l2.88 2.879a.75.75 0 0 0 1.06 0L20.409 7.53a.75.75 0 0 0 0-1.06z"
  />
);

export const RulerIcon = createIcon(path, "RulerIcon");

export default RulerIcon;
