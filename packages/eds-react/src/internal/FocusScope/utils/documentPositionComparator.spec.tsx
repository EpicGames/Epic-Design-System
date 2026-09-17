import React from "react";
import { render, screen } from "@testing-library/react";
import type { UnorderedItem } from "../types";
import { documentPositionComparator } from "./documentPositionComparator";

const harness = {
  get items() {
    return screen.getAllByTestId("item");
  },
};

describe("<FocusScope />: documentPositionComparator", () => {
  it("sorts unordered items corresponding DOM position", () => {
    render(
      <ul>
        <li data-testid="item">1</li>
        <li data-testid="item">
          <ul>
            <li data-testid="item">2</li>
            <li data-testid="item">3</li>
          </ul>
        </li>
        <li data-testid="item">4</li>
      </ul>
    );

    const orderedItems = harness.items.map<UnorderedItem>(node => ({
      name: "list",
      loop: false,
      suppressed: false,
      node,
      parent: null,
    }));
    const unorderedItems = [...orderedItems].reverse();

    expect(unorderedItems.sort(documentPositionComparator)).toEqual(
      orderedItems
    );
  });
});
