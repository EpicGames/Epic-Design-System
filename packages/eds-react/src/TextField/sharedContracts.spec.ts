import { cx } from "classix";
import { textFieldClasses, textFieldConstruction } from "../classes/TextField";
import { stackConstruction } from "../classes/Stack";
import { textConstruction } from "../classes/Text";

describe("TextField native composition contracts", () => {
  it("composes the default label row on a native Stack", () => {
    expect(
      cx(
        stackConstruction.root({ direction: "row", noWrap: true }),
        textFieldClasses.labelRow,
        textFieldClasses.labelRowBlock
      )
    ).toBe(textFieldConstruction.labelRow);
  });

  it.each([
    { disabled: false, exceeded: false },
    { disabled: false, exceeded: true },
    { disabled: true, exceeded: false },
    { disabled: true, exceeded: true },
  ])("composes counter presentation for %o", ({ disabled, exceeded }) => {
    expect(
      cx(
        textConstruction.root({ variant: "uiSM", color: "secondary" }),
        textFieldClasses.characterCounter,
        disabled
          ? textFieldClasses.characterCounterDisabled
          : exceeded && textFieldClasses.characterCounterExceeded
      )
    ).toBe(textFieldConstruction.characterCounter({ disabled, exceeded }));
  });
});
