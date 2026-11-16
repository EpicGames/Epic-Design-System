import type { Option } from "../ComboBox.types";
import formatDisplayText from "./formatDisplayText";
import resolveSingleLineSelection from "./resolveSingleLineSelection";

const padded: Option<number> = { value: 0, label: " Some Product" };
const comma: Option<number> = { value: 1, label: "Warhammer 40,000" };
const firstSame: Option<number> = { value: 2, label: "Same" };
const secondSame: Option<number> = { value: 3, label: "Same" };
const apple: Option<number> = { value: 4, label: "Apple" };
const banana: Option<number> = { value: 5, label: "Banana" };
const cherry: Option<number> = { value: 6, label: "Cherry" };
const disabled: Option<number> = {
  value: 7,
  label: "Locked",
  disabled: true,
};

const options: Option<number>[] = [
  padded,
  comma,
  firstSame,
  secondSame,
  apple,
  banana,
  cherry,
  disabled,
];

describe("resolveSingleLineSelection", () => {
  describe("unedited display text of the current selection", () => {
    it.each<{ name: string; selection: Option<number>[] }>([
      { name: "a label with surrounding whitespace", selection: [padded] },
      { name: "a label containing a comma", selection: [comma, banana] },
      {
        name: "the second of two options sharing a label",
        selection: [secondSame],
      },
      {
        name: "both options sharing a label",
        selection: [secondSame, firstSame],
      },
      { name: "a disabled selection", selection: [disabled, apple] },
      {
        name: "all the unusual labels together",
        selection: [padded, comma, secondSame, disabled],
      },
    ])("keeps $name", ({ selection }) => {
      const displayText = formatDisplayText(selection);
      expect(
        resolveSingleLineSelection(displayText, options, selection)
      ).toBeNull();
      // The trailing separator a pick from the list leaves behind.
      expect(
        resolveSingleLineSelection(`${displayText}, `, options, selection)
      ).toBeNull();
      expect(
        resolveSingleLineSelection(`${displayText},`, options, selection)
      ).toBeNull();
    });
  });

  describe("text typed after the unedited display text", () => {
    it("keeps the selection and appends a new match", () => {
      expect(
        resolveSingleLineSelection("Warhammer 40,000, Banana", options, [comma])
      ).toEqual([comma, banana]);
    });

    it("keeps a whitespace-padded selection when a match is appended", () => {
      expect(
        resolveSingleLineSelection(" Some Product, apple", options, [padded])
      ).toEqual([padded, apple]);
    });

    it("tolerates a missing space after the separator", () => {
      expect(
        resolveSingleLineSelection("Warhammer 40,000,Banana", options, [comma])
      ).toEqual([comma, banana]);
    });

    it("ignores an incomplete search term", () => {
      expect(
        resolveSingleLineSelection("Warhammer 40,000, Ban", options, [comma])
      ).toBeNull();
    });

    it("adds nothing for a label that is already selected", () => {
      expect(
        resolveSingleLineSelection("Apple, Apple", options, [apple])
      ).toBeNull();
    });

    it("adds the next option sharing an already-selected label", () => {
      expect(
        resolveSingleLineSelection("Same, Same", options, [firstSame])
      ).toEqual([firstSame, secondSame]);
    });

    it("never adds a disabled option", () => {
      expect(
        resolveSingleLineSelection("Apple, Locked", options, [apple])
      ).toBeNull();
    });
  });

  describe("edited text", () => {
    it("falls back to full resolution when a label is removed from the middle", () => {
      expect(
        resolveSingleLineSelection("Apple, , Cherry", options, [
          apple,
          banana,
          cherry,
        ])
      ).toEqual([apple, cherry]);
    });

    it("matches a whitespace-padded label from its trimmed text", () => {
      expect(
        resolveSingleLineSelection("Some Product, ", options, [padded, banana])
      ).toEqual([padded]);
    });

    it("resolves a shared label to the option already selected", () => {
      expect(
        resolveSingleLineSelection("Same, ", options, [secondSame, apple])
      ).toEqual([secondSame]);
    });

    it("keeps disabled selections the text no longer names", () => {
      expect(
        resolveSingleLineSelection("Banana, ", options, [disabled, apple])
      ).toEqual([disabled, banana]);
    });

    it("never adds a disabled option by typing its label", () => {
      expect(
        resolveSingleLineSelection("Apple, Locked", options, [banana])
      ).toEqual([apple]);
    });

    it("returns null when the edit resolves to the same selection", () => {
      expect(
        resolveSingleLineSelection("apple, BANANA", options, [apple, banana])
      ).toBeNull();
    });
  });

  describe("with nothing selected", () => {
    it("resolves pasted comma-separated input in segment order", () => {
      expect(resolveSingleLineSelection("Cherry, Apple", options, [])).toEqual([
        cherry,
        apple,
      ]);
    });

    it("returns null when nothing matches", () => {
      expect(resolveSingleLineSelection("Mango, Kiwi", options, [])).toBeNull();
    });

    it("does not treat the empty display text as a prefix", () => {
      expect(resolveSingleLineSelection(",Apple", options, [])).toEqual([
        apple,
      ]);
    });

    it("splits a typed comma label on its own comma", () => {
      expect(
        resolveSingleLineSelection("Warhammer 40,000", options, [])
      ).toBeNull();
    });
  });
});
