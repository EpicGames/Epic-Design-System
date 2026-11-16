import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zm-6.407 9.001a2.25 2.25 0 0 1-2.186 0L3.75 9.273V17.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75V9.273zM4.5 5.75a.75.75 0 0 0-.75.75v1.059l7.886 4.38a.75.75 0 0 0 .728 0l7.886-4.38V6.5a.75.75 0 0 0-.75-.75z"
  />
);

export const EnvelopeIcon = createIcon(path, "EnvelopeIcon");

export default EnvelopeIcon;
