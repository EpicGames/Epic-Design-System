"use client";

import React from "react";
import { expectError, expectType } from "tsd-lite";
import DateField from "@epicgames/eds-react/DateField";

// Range mode: onRangeStartChange receives the pending start or null.
<DateField
  rangeSelector
  value={null}
  timeZone="UTC"
  label="Dates"
  onRangeStartChange={rangeStart => {
    expectType<string | null>(rangeStart);
  }}
/>;

// Single mode: onRangeStartChange is not accepted.
expectError(
  <DateField
    value={null}
    timeZone="UTC"
    label="Date"
    onRangeStartChange={() => undefined}
  />
);
