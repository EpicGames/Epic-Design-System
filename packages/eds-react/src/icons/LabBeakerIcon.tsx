import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 2.25a.75.75 0 0 1 0 1.5h-.25v7.992l4.959 6.376c1.149 1.478.095 3.632-1.777 3.632H5.067c-1.872 0-2.926-2.154-1.776-3.632l4.959-6.376V3.75H8a.75.75 0 0 1 0-1.5zm-6.25 3H11a.75.75 0 0 1 0 1.5H9.75v1.5H11a.75.75 0 0 1 0 1.5H9.75v1.5H11a.75.75 0 0 1 0 1.5H9.367l-4.893 6.29a.75.75 0 0 0 .593 1.21h13.865a.75.75 0 0 0 .593-1.21l-5.117-6.58a.75.75 0 0 1-.158-.46V3.75h-4.5z"
  />
);

export const LabBeakerIcon = createIcon(path, "LabBeakerIcon");

export default LabBeakerIcon;
