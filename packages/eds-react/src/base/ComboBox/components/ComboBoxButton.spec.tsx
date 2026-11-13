import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { commonTests } from "../../../../../../tests/common-test-utils";
import ComboBoxButton, { type ComboBoxButtonProps } from "./ComboBoxButton";

const template = (props?: Partial<ComboBoxButtonProps>) => {
  return <ComboBoxButton onPress={() => {}} open={false} {...props} />;
};

commonTests(template());
const harness = {
  get button() {
    return screen.getByTestId<HTMLDivElement>("combobox-button");
  },
};

describe("event handler tests", () => {
  it("onPress is called without firing parent element onMouseDown event", async () => {
    const onMouseDown = jest.fn();
    const onPress = jest.fn();

    render(
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div onMouseDown={onMouseDown}>
        {template({
          onPress,
        })}
      </div>
    );

    await userEvent.click(harness.button);

    expect(onMouseDown).not.toHaveBeenCalled();
    expect(onPress).toHaveBeenCalled();
  });

  it("onPress is not called when disabled", async () => {
    const onPress = jest.fn();

    render(
      template({
        onPress,
        disabled: true,
      })
    );

    await userEvent.click(harness.button);

    expect(onPress).not.toHaveBeenCalled();
  });
});
