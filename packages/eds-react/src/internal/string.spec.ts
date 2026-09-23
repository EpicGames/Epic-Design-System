import { toSentenceCase } from "./string";

describe("toSentenceCase", () => {
  it("returns sentence case for given string", () => {
    expect(toSentenceCase("john doe")).toEqual("John doe");
    expect(toSentenceCase("john DOE")).toEqual("John doe");
    expect(toSentenceCase("JOHN")).toEqual("John");
    expect(toSentenceCase("j")).toEqual("J");
  });
});
