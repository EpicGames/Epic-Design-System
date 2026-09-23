/* eslint-disable testing-library/no-node-access */
import React from "react";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../../../tests/common-test-utils";
import { escapeRegExp } from "../../../internal/escapeRegExp";
import { ComboBoxItemLabel } from "./ComboBoxItem";

const template = (props: React.ComponentProps<typeof ComboBoxItemLabel>) => {
  return <ComboBoxItemLabel data-testid="label-test" {...props} />;
};

commonTests(
  template({
    children: "Test label",
  }),
  {
    noRefTests: true,
  }
);

describe("search highlight tests", () => {
  it("inputValue in the middle of a label is highlighted with <mark>", () => {
    const inputValue = "est";
    const labelText = "Test label";
    render(
      template({
        inputValue,
        children: labelText,
        searchHighlight: true,
      })
    );
    const label = screen.getByTestId("label-test");
    expect(label).toHaveTextContent(labelText);
    const mark = label.querySelector("mark");
    expect(mark).toHaveTextContent(new RegExp(inputValue, "i"));
  });
  it("inputValue with parentheses is highlighted with <mark>", () => {
    const inputValue = "(la";
    const labelText = "Test (label)";
    render(
      template({
        inputValue,
        children: labelText,
        searchHighlight: true,
      })
    );
    const label = screen.getByTestId("label-test");
    expect(label).toHaveTextContent(labelText);
    const mark = label.querySelector("mark");
    expect(mark).toHaveTextContent(new RegExp(escapeRegExp(inputValue), "i"));
  });
  it("inputValue at the start of a label is highlighted with <mark>", () => {
    const inputValue = "tes";
    const labelText = "Test label";
    render(
      template({
        inputValue,
        children: labelText,
        searchHighlight: true,
      })
    );
    const label = screen.getByTestId("label-test");
    expect(label).toHaveTextContent(labelText);
    const mark = label.querySelector("mark");
    expect(mark).toHaveTextContent(new RegExp(inputValue, "i"));
  });
  it("inputValue at the end of a label is highlighted with <mark>", () => {
    const inputValue = "bel";
    const labelText = "Test label";
    render(
      template({
        inputValue,
        children: labelText,
        searchHighlight: true,
      })
    );
    const label = screen.getByTestId("label-test");
    expect(label).toHaveTextContent(labelText);
    const mark = label.querySelector("mark");
    expect(mark).toHaveTextContent(new RegExp(inputValue, "i"));
  });
  it("inputValue at the end of a label without spaces is highlighted with <mark>", () => {
    const inputValue = "test";
    const labelText = "Test";
    render(
      template({
        inputValue,
        children: labelText,
        searchHighlight: true,
      })
    );
    const label = screen.getByTestId("label-test");
    expect(label).toHaveTextContent(labelText);
    const mark = label.querySelector("mark");
    expect(mark).toHaveTextContent(new RegExp(inputValue, "i"));
  });
  it("inputValue with space is highlighted with <mark>", () => {
    const inputValue = "st la";
    const labelText = "Test label";
    render(
      template({
        inputValue,
        children: labelText,
        searchHighlight: true,
      })
    );
    const label = screen.getByTestId("label-test");
    expect(label).toHaveTextContent(labelText);
    const mark = label.querySelector("mark");
    expect(mark).toHaveTextContent(new RegExp(inputValue, "i"));
  });
});
