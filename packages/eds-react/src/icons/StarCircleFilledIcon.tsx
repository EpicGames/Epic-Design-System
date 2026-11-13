import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25M12 6c-.14 0-.27.07-.349.184l-.03.051-1.558 3.142-3.483.509a.424.424 0 0 0-.233.721l2.518 2.445-.594 3.453a.424.424 0 0 0 .613.446L12 15.32l3.116 1.632a.422.422 0 0 0 .613-.446l-.595-3.453 2.52-2.445a.423.423 0 0 0-.234-.721l-3.484-.509-1.557-3.142A.42.42 0 0 0 12 6"
  />
);

export const StarCircleFilledIcon = createIcon(path, "StarCircleFilledIcon");

export default StarCircleFilledIcon;
