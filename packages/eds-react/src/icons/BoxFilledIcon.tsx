import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m3.625 8.206.01.005 7.615 4.23v9.448a2.3 2.3 0 0 1-.375-.172l-6.728-3.883a2.25 2.25 0 0 1-1.125-1.95V8.117q0-.127.015-.251zm17.336-.34q.015.125.016.25v7.768c0 .804-.43 1.548-1.125 1.95l-6.727 3.883q-.18.105-.375.172v-9.448l7.614-4.23.011-.005zM15.533 9.18 12 11.142 4.363 6.9l-.67-.387q.203-.2.454-.346l2.95-1.704zm-4.658-6.895a2.25 2.25 0 0 1 2.25 0l6.727 3.883q.251.147.453.346l-.67.387-2.56 1.423L8.608 3.59z"
  />
);

export const BoxFilledIcon = createIcon(path, "BoxFilledIcon");

export default BoxFilledIcon;
