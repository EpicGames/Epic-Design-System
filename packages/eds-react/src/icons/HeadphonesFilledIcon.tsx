import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25A9.75 9.75 0 0 1 21.75 12q0 .55-.064 1.088a15 15 0 0 1-.115.788c-.406 2.377-1.33 4.525-2.027 5.9-.666 1.317-2.239 1.715-3.483 1.093a2.47 2.47 0 0 1-1.2-3.096l1.28-3.33A2.25 2.25 0 0 1 18.243 13h1.942l.011-.088q.055-.456.055-.912a8.25 8.25 0 0 0-16.5 0q0 .456.055.912l.011.088h1.942a2.25 2.25 0 0 1 2.1 1.442l1.282 3.331a2.47 2.47 0 0 1-1.202 3.096c-1.243.622-2.816.224-3.482-1.093-.696-1.375-1.62-3.523-2.027-5.9a16 16 0 0 1-.115-.788A9 9 0 0 1 2.25 12 9.75 9.75 0 0 1 12 2.25"
  />
);

export const HeadphonesFilledIcon = createIcon(path, "HeadphonesFilledIcon");

export default HeadphonesFilledIcon;
