import type { Option } from "../ComboBox.types";
import findMatchingOptions from "./findMatchingOptions";

const options: Option<number>[] = [
  { value: 0, label: "Apple" },
  { value: 1, label: "Banana" },
  { value: 2, label: "Cherry" },
  { value: 3, label: "Dragonfruit" },
];

describe("findMatchingOptions", () => {
  it.each<{ input: string; expected: number[]; name: string }>([
    { name: "comma-separated input", input: "Apple, Cherry", expected: [0, 2] },
    {
      name: "case-insensitive match",
      input: "apple, BANANA",
      expected: [0, 1],
    },
    {
      name: "extra whitespace around segments",
      input: "  Apple ,  Banana  ",
      expected: [0, 1],
    },
    { name: "empty string", input: "", expected: [] },
    { name: "only commas and whitespace", input: ", , ,", expected: [] },
    {
      name: "non-matching segments ignored",
      input: "Apple, Mango, Cherry",
      expected: [0, 2],
    },
    {
      name: "duplicates kept only once",
      input: "Apple, Banana, Apple",
      expected: [0, 1],
    },
    { name: "single value without commas", input: "Banana", expected: [1] },
    { name: "trailing comma", input: "Apple, ", expected: [0] },
    { name: "leading comma", input: ", Apple", expected: [0] },
    { name: "no segments match", input: "Mango, Kiwi", expected: [] },
    {
      name: "preserves input order",
      input: "Cherry, Apple",
      expected: [2, 0],
    },
  ])("$name: $input", ({ input, expected }) => {
    expect(findMatchingOptions(input, options)).toEqual(
      expected.map(i => options[i])
    );
  });

  describe("option labels with surrounding whitespace", () => {
    const paddedOptions: Option<number>[] = [
      { value: 0, label: " Some Product" },
      { value: 1, label: "Banana " },
      { value: 2, label: "  Cherry  " },
    ];

    it.each<{ input: string; expected: number[]; name: string }>([
      {
        name: "leading whitespace in the label",
        input: "Some Product",
        expected: [0],
      },
      {
        name: "trailing whitespace in the label",
        input: "Banana",
        expected: [1],
      },
      {
        name: "whitespace on both sides of the label",
        input: "Cherry",
        expected: [2],
      },
      {
        name: "the label's own display text",
        input: " Some Product, Banana ,   Cherry  ",
        expected: [0, 1, 2],
      },
      {
        name: "case-insensitive against a padded label",
        input: "some product, BANANA",
        expected: [0, 1],
      },
    ])("$name: $input", ({ input, expected }) => {
      expect(findMatchingOptions(input, paddedOptions)).toEqual(
        expected.map(i => paddedOptions[i])
      );
    });
  });

  describe("option labels containing a comma", () => {
    const commaOptions: Option<number>[] = [
      { value: 0, label: "Warhammer 40,000" },
      { value: 1, label: "Banana" },
    ];

    it("splits a typed comma label on its own comma, so it does not match", () => {
      expect(findMatchingOptions("Warhammer 40,000", commaOptions)).toEqual([]);
    });

    it("still matches the other segments around a comma label", () => {
      expect(
        findMatchingOptions("Warhammer 40,000, Banana", commaOptions)
      ).toEqual([commaOptions[1]]);
    });
  });

  describe("options sharing a label", () => {
    const duplicateOptions: Option<number>[] = [
      { value: 0, label: "Same" },
      { value: 1, label: "Same" },
      { value: 2, label: "Other" },
    ];

    it("resolves a single segment to the first option in candidate order", () => {
      expect(findMatchingOptions("Same", duplicateOptions)).toEqual([
        duplicateOptions[0],
      ]);
      const reordered = [duplicateOptions[1], duplicateOptions[0]];
      expect(findMatchingOptions("Same", reordered)).toEqual([
        duplicateOptions[1],
      ]);
    });

    it("resolves a repeated segment to the next option sharing the label", () => {
      expect(findMatchingOptions("Same, Same", duplicateOptions)).toEqual([
        duplicateOptions[0],
        duplicateOptions[1],
      ]);
    });
  });

  it("works with string-valued options", () => {
    const stringOptions: Option<string>[] = [
      { value: "a", label: "Alpha" },
      { value: "b", label: "Beta" },
    ];
    expect(findMatchingOptions("Beta, Alpha", stringOptions)).toEqual([
      stringOptions[1],
      stringOptions[0],
    ]);
  });
});
