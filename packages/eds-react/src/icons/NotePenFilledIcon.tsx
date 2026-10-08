import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m21.06 18-4.53 4.53a.75.75 0 0 1-.382.205l-2.5.5a.75.75 0 0 1-.883-.883l.5-2.5a.75.75 0 0 1 .205-.382L18 14.94zM17.5 2.25a2.25 2.25 0 0 1 2.25 2.25v6.94a2.2 2.2 0 0 0-.67.375l-.172.155-5.173 5.172A.75.75 0 0 0 13 16.25H9a.75.75 0 0 0 0 1.5h4a1 1 0 0 0 .142-.015l-.542.543a2.25 2.25 0 0 0-.577.99l-.039.16-.463 2.322H6.5a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25zm2.47 10.72a.75.75 0 0 1 1.06 0l2 2a.75.75 0 0 1 0 1.06L22 17.06 18.94 14zM9 13.25a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5zm0-7a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75V7a.75.75 0 0 0-.75-.75z"
  />
);

export const NotePenFilledIcon = createIcon(path, "NotePenFilledIcon");

export default NotePenFilledIcon;
