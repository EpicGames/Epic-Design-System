import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.288 2.763a.75.75 0 0 1 1.424.475l-6 18a.751.751 0 0 1-1.424-.475zM18.5 10.25a2.75 2.75 0 0 1 2.104 4.519A2.75 2.75 0 0 1 19 19.75h-3a.75.75 0 0 1-.75-.75v-8a.75.75 0 0 1 .75-.75zm-1.75 8H19a1.25 1.25 0 0 0 0-2.5h-2.25zm0-4h1.75a1.25 1.25 0 0 0 0-2.5h-1.75zM5.621 4.26a.75.75 0 0 1 .595.517l2.5 8a.75.75 0 0 1-1.432.447l-.773-2.474H3.489l-.773 2.474a.75.75 0 0 1-1.432-.447l2.5-8 .045-.113A.75.75 0 0 1 4.5 4.25h1zM3.958 9.25h2.084L5 5.914z"
  />
);

export const ASlashBIcon = createIcon(path, "ASlashBIcon");

export default ASlashBIcon;
