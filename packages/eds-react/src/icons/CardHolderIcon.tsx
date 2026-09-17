import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM3.75 17.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-5.75H16c-.056 0-.13.02-.219.102a.9.9 0 0 0-.237.375 3.75 3.75 0 0 1-7.088 0 .9.9 0 0 0-.237-.375c-.09-.081-.163-.102-.219-.102H3.75zm0-7.25H8c1.002 0 1.638.808 1.873 1.486a2.251 2.251 0 0 0 4.254 0c.235-.678.87-1.486 1.873-1.486h4.25v-1.5H3.75zm.75-4.5a.75.75 0 0 0-.75.75v.75h16.5V6.5a.75.75 0 0 0-.75-.75z"
  />
);

export const CardHolderIcon = createIcon(path, "CardHolderIcon");

export default CardHolderIcon;
