import React from "react";
import { expectAssignable, expectError, expectType } from "tsd-lite";
import Switch, { type SwitchProps } from "@epicgames/eds-react/Switch";
import type { SwitchOwnProps } from "@epicgames/eds-react/ownProps/Switch";
import type { SwitchSizeVariants } from "../Switch/switchConstruction";

const callbacks: SwitchProps = {
  onChange: checked => {
    expectType<boolean>(checked);
  },
  buttonProps: {
    defaultChecked: true,
    form: "form",
    "aria-describedby": "description",
    onClick: event => {
      expectType<React.MouseEvent<HTMLButtonElement>>(event);
    },
  },
};

<Switch
  label={<span>Label</span>}
  ref={React.createRef<HTMLDivElement>()}
  checked={false}
  defaultChecked={false}
  size={false}
  required
  value={["a", "b"]}
  {...callbacks}
/>;

type Shared = SwitchOwnProps<
  string,
  { trackingId?: number; disabled?: boolean; ref?: string }
>;
declare const shared: Shared;
expectType<string | undefined>(shared.label);
expectType<SwitchSizeVariants["size"]>(shared.size);
expectType<number | undefined>(shared.buttonProps?.trackingId);
expectAssignable<Shared>({ checked: true, buttonProps: { trackingId: 1 } });
expectError(shared.buttonProps?.disabled);
expectError(shared.buttonProps?.ref);
declare const props: SwitchProps;
expectType<boolean | undefined>(props.checked);
expectType<string | number | readonly string[] | undefined>(props.value);
expectError(<Switch checked="indeterminate" />);
expectError(
  <Switch buttonProps={{ ref: React.createRef<HTMLButtonElement>() }} />
);
expectError(<Switch buttonProps={{ disabled: true }} />);
expectError(<Switch buttonProps={{ type: "submit" }} />);
expectError(<Switch buttonProps={{ "aria-label": "Label" }} />);
