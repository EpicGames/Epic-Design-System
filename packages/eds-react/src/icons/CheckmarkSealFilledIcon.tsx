import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.409 2.53a2.25 2.25 0 0 1 3.181 0l1.5 1.5c.14.14.332.22.53.22h1.88a2.25 2.25 0 0 1 2.25 2.25v1.879c0 .198.079.39.22.53l1.5 1.5a2.25 2.25 0 0 1 0 3.182l-1.5 1.5a.75.75 0 0 0-.22.53V17.5a2.25 2.25 0 0 1-2.25 2.25h-1.88a.75.75 0 0 0-.53.22l-1.5 1.5a2.25 2.25 0 0 1-3.181 0l-1.5-1.5a.75.75 0 0 0-.53-.22h-1.88a2.25 2.25 0 0 1-2.25-2.25v-1.88a.75.75 0 0 0-.22-.53l-1.5-1.5a2.25 2.25 0 0 1 0-3.181l1.5-1.5a.75.75 0 0 0 .22-.53v-1.88A2.25 2.25 0 0 1 6.5 4.25h1.88a.75.75 0 0 0 .53-.219zm6.12 6.44a.75.75 0 0 0-1.06 0L11 13.44l-1.97-1.97a.75.75 0 0 0-1.06 1.06L11 15.56l5.53-5.53a.75.75 0 0 0 0-1.06"
  />
);

export const CheckmarkSealFilledIcon = createIcon(
  path,
  "CheckmarkSealFilledIcon"
);

export default CheckmarkSealFilledIcon;
