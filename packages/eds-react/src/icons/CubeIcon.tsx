import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.876 2.283a2.25 2.25 0 0 1 2.25 0l6.727 3.884a2.25 2.25 0 0 1 1.124 1.95v7.767c0 .804-.428 1.547-1.125 1.95l-6.726 3.883a2.25 2.25 0 0 1-2.25 0l-6.728-3.884a2.25 2.25 0 0 1-1.125-1.949V8.116c0-.803.43-1.547 1.125-1.949zM4.523 15.884a.75.75 0 0 0 .375.65l6.353 3.666v-7.758L4.523 8.703zm8.228-3.442V20.2l6.352-3.667a.75.75 0 0 0 .374-.649v-7.18zm-.375-8.859a.75.75 0 0 0-.75 0l-6.49 3.745 6.865 3.814 6.863-3.813z"
  />
);

export const CubeIcon = createIcon(path, "CubeIcon");

export default CubeIcon;
