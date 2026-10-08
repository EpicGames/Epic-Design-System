import React from "react";
import { commonTests } from "../../../../../../tests/common-test-utils";
import ComboBoxInput, { type ComboBoxInputProps } from "./ComboBoxInput";

const template = (props?: Partial<ComboBoxInputProps>) => {
  return <ComboBoxInput size="md" {...props} />;
};

commonTests(template(), {
  axe: {
    rules: {
      label: {
        enabled: false,
      },
    },
  },
});
