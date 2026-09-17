import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.636 15.345a.75.75 0 1 1 .728 1.31l-9 5a.75.75 0 0 1-.728 0l-9-5a.75.75 0 0 1 .728-1.31L12 20.142zm0-4a.75.75 0 1 1 .728 1.31l-9 5a.75.75 0 0 1-.728 0l-9-5a.75.75 0 0 1 .728-1.31L12 16.142zm-9-9a.75.75 0 0 1 .728 0l9 5a.75.75 0 0 1 0 1.31l-9 5a.75.75 0 0 1-.728 0l-9-5a.75.75 0 0 1 0-1.31z"
  />
);

export const Stack3FilledIcon = createIcon(path, "Stack3FilledIcon");

export default Stack3FilledIcon;
