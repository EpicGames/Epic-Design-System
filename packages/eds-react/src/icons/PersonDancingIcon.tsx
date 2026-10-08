import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 4.25a.75.75 0 0 1 .75.75v1.5c0 .317-.2.6-.498.706l-5.488 1.96.467 6.56L18.6 21.55a.75.75 0 0 1-1.2.9l-4.275-5.7h-2.348l-2.785 2.387 1.632 2.447a.75.75 0 1 1-1.248.832l-2-3a.75.75 0 0 1 .136-.985l3.14-2.692-1.27-4.652-3.13 1.12A.75.75 0 0 1 4.25 11.5V7a.75.75 0 0 1 1.5 0v3.435l12.5-4.463V5a.75.75 0 0 1 .75-.75m-9.201 6.331 1.274 4.669h1.621l-.397-5.56zM10 2.25a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5m0 1.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5"
  />
);

export const PersonDancingIcon = createIcon(path, "PersonDancingIcon");

export default PersonDancingIcon;
