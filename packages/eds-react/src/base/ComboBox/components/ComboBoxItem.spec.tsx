import React from "react";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../../../tests/common-test-utils";
import * as checkBoxStyles from "../../../Checkbox/Checkbox.css";
import { renderListItemSlot } from "../1-ComboBox.css";
import { mockOptions } from "../utils";
import ComboBoxItem, { type ComboBoxItemProps } from "./ComboBoxItem";
import { ListItemContext } from "./ListItemContext";

const mockOption = mockOptions[0];

const TestWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ListItemContext.Provider
    value={{
      activeIndex: null,
      hasSelection: false,
      inputValue: "",
      multiple: false,
      searchHighlight: false,
      virtualized: false,
    }}
  >
    {children}
  </ListItemContext.Provider>
);

const template = (props?: Partial<ComboBoxItemProps>) => {
  return <ComboBoxItem index={0} selected={false} {...mockOption} {...props} />;
};

commonTests(template(), {
  wrapper: TestWrapper,
  axe: {
    rules: {
      "aria-required-parent": { enabled: false },
    },
  },
});

// Multi-select must not apply the Checkbox `root` recipe to the outer
// menu-item wrapper. The Checkbox root sets `display: flex` and breaks
// `width: 100%` / `flex: 1` children inside `renderListItem`.
describe("menu-item layout parity", () => {
  const MultiWrapper: React.FC<{
    children: React.ReactNode;
    renderListItem?: (o: {
      label: string;
      value: number | string;
    }) => React.ReactNode;
  }> = ({ children, renderListItem }) => (
    <ListItemContext.Provider
      value={{
        activeIndex: null,
        hasSelection: false,
        inputValue: "",
        multiple: true,
        searchHighlight: false,
        virtualized: false,
        renderListItem,
      }}
    >
      {children}
    </ListItemContext.Provider>
  );

  const SingleWrapper: React.FC<{
    children: React.ReactNode;
    renderListItem?: (o: {
      label: string;
      value: number | string;
    }) => React.ReactNode;
  }> = ({ children, renderListItem }) => (
    <ListItemContext.Provider
      value={{
        activeIndex: null,
        hasSelection: false,
        inputValue: "",
        multiple: false,
        searchHighlight: false,
        virtualized: false,
        renderListItem,
      }}
    >
      {children}
    </ListItemContext.Provider>
  );

  it("does not apply Checkbox root class to the outer wrapper in multi variant", () => {
    render(
      <MultiWrapper>
        <ComboBoxItem index={0} selected={false} {...mockOption} />
      </MultiWrapper>
    );

    const option = screen.getByRole("option");
    // The Checkbox `root` recipe (any variant) must not be applied to the
    // outer menu-item wrapper — its `display: flex` is what broke layout
    // parity with the single-select variant.
    expect(option).not.toHaveClass(checkBoxStyles.root.classNames.base);
  });

  it("wraps renderListItem in the same slot class in both variants", () => {
    const customRender = ({ label }: { label: string }) => (
      <div data-testid="slot-child" style={{ flex: 1 }}>
        {label}
      </div>
    );

    const view = render(
      <SingleWrapper renderListItem={customRender}>
        <ComboBoxItem index={0} selected={false} {...mockOption} />
      </SingleWrapper>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const singleParent = screen.getByTestId("slot-child").parentElement;
    expect(singleParent).toBeInTheDocument();
    expect(singleParent?.className).toContain(renderListItemSlot);
    const singleTag = singleParent?.tagName;
    view.unmount();

    render(
      <MultiWrapper renderListItem={customRender}>
        <ComboBoxItem index={0} selected={false} {...mockOption} />
      </MultiWrapper>
    );
    // eslint-disable-next-line testing-library/no-node-access
    const multiParent = screen.getByTestId("slot-child").parentElement;
    expect(multiParent).toBeInTheDocument();
    expect(multiParent?.className).toContain(renderListItemSlot);
    expect(multiParent?.tagName).toBe(singleTag);
  });
});
