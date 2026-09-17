import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M9 2.25a.75.75 0 0 1 .655.386L12 6.854l2.345-4.218.054-.085a.75.75 0 0 1 .6-.301h6a.75.75 0 0 1 .656 1.114l-4.232 7.617a6.75 6.75 0 1 1-10.847 0L2.344 3.363A.75.75 0 0 1 3 2.25zm3 7.5a5.25 5.25 0 1 0 0 10.5 5.25 5.25 0 0 0 0-10.5m-.278 2.054a.75.75 0 0 1 1.028.696v4.25h.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5h.5v-3.143l-.222.09a.75.75 0 0 1-.556-1.393zm1.183-3.492a6.73 6.73 0 0 1 3.439 1.524l3.381-6.086h-4.284zm-5.25 1.523a6.7 6.7 0 0 1 3.438-1.523L8.558 3.75H4.274z"
  />
);

export const Medal1Icon = createIcon(path, "Medal1Icon");

export default Medal1Icon;
