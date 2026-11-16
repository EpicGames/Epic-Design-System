import React from "react";
import { commonTests } from "../../../../../../tests/common-test-utils";
import { mockOptions } from "../utils";
import ComboBoxFormInputs from "./ComboBoxFormInputs";

const template = () => {
  return <ComboBoxFormInputs value={mockOptions[0]} name="test" />;
};

commonTests(template(), {
  noRefTests: true,
});
