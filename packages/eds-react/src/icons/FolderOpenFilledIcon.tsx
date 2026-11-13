import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.753 10.25a1.75 1.75 0 0 1 1.709 2.13l-1.556 7a1.75 1.75 0 0 1-1.708 1.37H4.248a1.75 1.75 0 0 1-1.71-2.13l1.556-7a1.75 1.75 0 0 1 1.708-1.37zm-12.374-7a2.25 2.25 0 0 1 1.59.66l2.342 2.34h6.19a2.25 2.25 0 0 1 2.25 2.25v.25h-1.5V8.5a.75.75 0 0 0-.75-.75H12a.75.75 0 0 1-.53-.22L8.91 4.97a.75.75 0 0 0-.531-.22H4.5a.75.75 0 0 0-.75.75v3.982a3.24 3.24 0 0 0-1.047 1.54l-.016.058-.04.147-.017.068-.38 1.709V5.5A2.25 2.25 0 0 1 4.5 3.25z"
  />
);

export const FolderOpenFilledIcon = createIcon(path, "FolderOpenFilledIcon");

export default FolderOpenFilledIcon;
