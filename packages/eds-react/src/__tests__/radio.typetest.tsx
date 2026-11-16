import React from "react";
import { expectAssignable, expectError, expectType } from "tsd-lite";
import Radio, { type RadioProps } from "@epicgames/eds-react/Radio";
import type { RadioGroupProps } from "@epicgames/eds-react/RadioGroup";
import type { RadioOwnProps } from "@epicgames/eds-react/ownProps/Radio";
import type { RadioGroupOwnProps } from "@epicgames/eds-react/ownProps/RadioGroup";
import type { SizeVariant as RadioSizeVariant } from "../Radio/Radio.css";
import type { SizeVariant as RadioGroupSizeVariant } from "../RadioGroup/RadioGroup.css";

<Radio
  value="a"
  ref={React.createRef<HTMLDivElement>()}
  buttonProps={{
    className: "custom",
    tabIndex: -1,
    onClick: event => {
      expectType<React.MouseEvent<HTMLButtonElement>>(event);
    },
    onKeyDown: event => {
      expectType<React.KeyboardEvent<HTMLButtonElement>>(event);
    },
  }}
/>;

type SharedItem = RadioOwnProps<
  string,
  { trackingId?: number; disabled?: boolean }
>;
declare const shared: SharedItem;
expectType<string | undefined>(shared.label);
expectType<number | undefined>(shared.buttonProps?.trackingId);
expectAssignable<SharedItem>({ value: "a", buttonProps: { trackingId: 1 } });
expectError(shared.buttonProps?.disabled);

expectType<RadioSizeVariant>(shared.size);
declare const sharedGroup: RadioGroupOwnProps<string>;
expectType<RadioGroupSizeVariant>(sharedGroup.size);
declare const radioProps: RadioProps;
expectType<RadioSizeVariant>(radioProps.size);
declare const groupProps: RadioGroupProps;
expectType<RadioGroupSizeVariant>(groupProps.size);

expectError(
  <Radio
    value="a"
    buttonProps={{ ref: React.createRef<HTMLButtonElement>() }}
  />
);
expectError(<Radio value="a" buttonProps={{ disabled: true }} />);
expectError(<Radio value="a" buttonProps={{ value: "b" }} />);
expectError(<Radio value="a" buttonProps={{ role: "button" }} />);
expectError(<Radio value="a" buttonProps={{ type: "submit" }} />);
expectError(<Radio value="a" buttonProps={{ "aria-checked": true }} />);
expectError(<Radio value="a" buttonProps={{ "aria-label": "Label" }} />);
expectError(<Radio value="a" buttonProps={{ "aria-labelledby": "label" }} />);
expectError(
  <Radio value="a" buttonProps={{ "aria-describedby": "details" }} />
);
expectError(<Radio value="a" buttonProps={{ "data-state": "checked" }} />);
expectError(<Radio value="a" buttonProps={{ "data-disabled": "" }} />);
