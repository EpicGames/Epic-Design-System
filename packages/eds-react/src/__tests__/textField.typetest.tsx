"use client";

import React, { createRef, type ReactNode } from "react";
import TextField, { type TextFieldProps } from "@epicgames/eds-react/TextField";
// eslint-disable-next-line no-restricted-imports -- Verify the public root export alongside the component subpath.
import { TextField as RootTextField } from "@epicgames/eds-react";
import type { TextFieldOwnProps } from "@epicgames/eds-react/ownProps/TextField";
import type { CharacterCounterOwnProps } from "@epicgames/eds-react/ownProps/CharacterCounter";
import type { TextFieldOwnProps as BarrelOwnProps } from "@epicgames/eds-react/ownProps";
import {
  textFieldClasses,
  textFieldConstruction,
} from "@epicgames/eds-react/classes/TextField";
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

declare const node: { nativeNode: true };
const native: TextFieldOwnProps<typeof node> = {
  label: node,
  endAdornment: node,
  size: false,
};
const barrel: BarrelOwnProps<typeof node> = native;
expectType<typeof node | undefined>(barrel.label);
const counter: CharacterCounterOwnProps = { id: "count" };
expectType<string | undefined>(counter.charactersLeftLabel);
expectType<string | undefined>(counter.charactersExceededLabel);
expectType<string>(textFieldClasses.labelRow);
expectType<string>(textFieldClasses.labelRowBlock);
expectType<string>(textFieldClasses.characterCounterDisabled);
expectType<string>(textFieldClasses.characterCounterExceeded);
expectType<string>(textFieldConstruction.labelRow);
expectType<string>(
  textFieldConstruction.characterCounter({ disabled: true, exceeded: true })
);

declare const reactOwn: TextFieldOwnProps<ReactNode>;
const textarea: TextFieldProps<true> = {
  ...reactOwn,
  multiline: true,
  defaultValue: "initial",
  inputProps: { ref: createRef<HTMLTextAreaElement>() },
};
<TextField {...textarea} />;
<RootTextField
  size={false}
  type="number"
  valueAsNumber
  value={null}
  onChange={value => expectType<number | null>(value)}
/>;
<TextField characterLimit={0} showCurrentCount characterLimitDivider=" / " />;
<TextField
  autoComplete="email"
  inputProps={{ ref: createRef<HTMLInputElement>() }}
/>;

// @ts-expect-error Native events stay outside shared own props.
const eventProp: TextFieldOwnProps<typeof node> = { onChange: () => undefined };
// @ts-expect-error Shared node content follows its consumer's node type.
const wrongNode: TextFieldOwnProps<typeof node> = { label: "text" };
void eventProp;
void wrongNode;
