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
  ])("$name — $input", ({ input, expected }) => {
    expect(findMatchingOptions(input, options)).toEqual(
      expected.map(i => options[i])
    );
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
