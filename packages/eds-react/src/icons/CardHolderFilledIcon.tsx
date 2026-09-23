import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zm-15.75 6H7.5c1 0 1.648.803 1.86 1.525a2.752 2.752 0 0 0 5.28 0c.212-.722.86-1.525 1.86-1.525h3.75v-1.5H3.75zm.75-4.5a.75.75 0 0 0-.75.75v.75h16.5V6.5a.75.75 0 0 0-.75-.75z"
  />
);

export const CardHolderFilledIcon = createIcon(path, "CardHolderFilledIcon");

export default CardHolderFilledIcon;
