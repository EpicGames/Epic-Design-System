import TextField from "@epicgames/eds-react/TextField";
import React from "react";
import { expectError, expectType } from "tsd-lite";

// enterKeyHint attribute exists for `input`, but not for `textarea`.
expectType(
  <TextField label="Label" inputProps={{ enterKeyHint: "next" }} value="" />
);
// TODO: React 19 types don't properly detect enterKeyHint on textarea as error
// expectError(
//   <TextField label="Label" multiline inputProps={{ enterKeyHint: "next" }} />
// );
// expectError(
//   <TextField label="Label" multiline inputProps={{ enterKeyHint: "666" }} />
// );
expectType(<TextField label="Label" multiline value="" />);
expectType(
  <TextField label="Label" multiline inputProps={{ cols: 2 }} value="" />
);
expectError(<TextField label="Label" inputProps={{ cols: 2 }} />);
