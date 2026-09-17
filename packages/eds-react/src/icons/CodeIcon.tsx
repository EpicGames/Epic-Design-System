import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.268 2.837a.751.751 0 0 1 1.464.326l-4 18a.75.75 0 0 1-1.464-.326zM5.47 6.97a.75.75 0 0 1 1.06 1.06L2.56 12l3.97 3.97a.75.75 0 0 1-1.06 1.06L.44 12zm12 0a.75.75 0 0 1 1.06 0L23.56 12l-5.03 5.03a.75.75 0 0 1-1.06-1.06L21.44 12l-3.97-3.97a.75.75 0 0 1 0-1.06"
  />
);

export const CodeIcon = createIcon(path, "CodeIcon");

export default CodeIcon;
