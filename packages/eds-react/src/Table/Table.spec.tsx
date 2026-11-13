import React from "react";
import userEvent from "@testing-library/user-event";
import { render, screen, within, act } from "@testing-library/react";
import { commonTests } from "../../../../tests/common-test-utils";
import { themeVars } from "../theme/themeVars.css";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableColumn,
  TableCell,
  useTableState,
} from ".";

// ---------------------------------------------------------------------------
// commonTests
// ---------------------------------------------------------------------------

describe("<Table />", () => {
  commonTests(
    <Table
      selection="multiple"
      selectionColumnLabel="Selection options"
      selectionAllInputLabel="Select all"
      selectionInputLabel="Select"
    >
      <TableHead>
        <TableRow>
          <TableColumn sortable defaultOrder="ascending">
            Column
          </TableColumn>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>Cell</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Cell</TableCell>
        </TableRow>
        <TableRow subRow>
          <TableCell>Cell</TableCell>
        </TableRow>
        <TableRow defaultExpanded defaultSelected>
          <TableCell>Cell</TableCell>
        </TableRow>
        <TableRow subRow>
          <TableCell>Cell</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
});

describe("<Table /> with nested subrows", () => {
  commonTests(
    <Table>
      <TableHead>
        <TableRow>
          <TableColumn>Column</TableColumn>
        </TableRow>
      </TableHead>
      <TableBody>
        <TableRow defaultExpanded>
          <TableCell>Root</TableCell>
        </TableRow>
        <TableRow subRow defaultExpanded>
          <TableCell>Child</TableCell>
        </TableRow>
        <TableRow subRow={2}>
          <TableCell>Grandchild</TableCell>
        </TableRow>
        <TableRow subRow>
          <TableCell>Child 2</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
});

describe("<TableHead />", () => {
  commonTests(
    <TableHead>
      <TableRow>
        <TableColumn>Column</TableColumn>
      </TableRow>
    </TableHead>,
    {
      axe: {
        rules: {
          "aria-required-parent": { enabled: false },
        },
      },
    }
  );
});

describe("<TableBody />", () => {
  commonTests(
    <TableBody>
      <TableRow>
        <TableCell>Cell</TableCell>
      </TableRow>
    </TableBody>,
    {
      axe: {
        rules: {
          "aria-required-parent": { enabled: false },
        },
      },
    }
  );
});

describe("<TableRow />", () => {
  commonTests(
    <TableRow>
      <TableCell>Cell</TableCell>
    </TableRow>,
    {
      axe: {
        rules: {
          "aria-required-parent": { enabled: false },
        },
      },
    }
  );
});

describe("<TableColumn />", () => {
  commonTests(<TableColumn>Colunm</TableColumn>, {
    axe: {
      rules: {
        "aria-required-parent": { enabled: false },
      },
    },
  });
});

describe("<TableCell />", () => {
  commonTests(<TableCell>Cell</TableCell>, {
    axe: {
      rules: {
        "aria-required-parent": { enabled: false },
      },
    },
  });
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Wrapper that wires up `useTableState` so `onStateChange` flows through the
 * Table context and we can assert against emitted state.
 */
function StatefulTable({
  children,
  ...tableProps
}: React.ComponentProps<typeof Table>) {
  const { onChange, ...state } = useTableState(); // eslint-disable-line @typescript-eslint/no-unused-vars
  return (
    <Table {...tableProps} onStateChange={onChange}>
      {children}
    </Table>
  );
}

// ---------------------------------------------------------------------------
// Single selection
// ---------------------------------------------------------------------------

describe("Selection - single", () => {
  function renderSingleSelection({
    defaultSelected,
  }: { defaultSelected?: boolean } = {}) {
    return render(
      <StatefulTable
        selection="single"
        selectionColumnLabel="Selection options"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1" defaultSelected={defaultSelected}>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
          <TableRow id="row-3">
            <TableCell>Charlie</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );
  }

  it("renders radio buttons for each row", () => {
    renderSingleSelection();
    const radios = screen.getAllByRole("radio");
    expect(radios.length).toBe(3);
  });

  it("selects a row when clicking it", async () => {
    renderSingleSelection();
    const rows = screen.getAllByRole("row").filter(r => !r.hidden);
    // body rows start after the head row
    const bodyRows = rows.filter(r => r.getAttribute("aria-level"));

    await userEvent.click(bodyRows[1]); // Click Bob

    const radios = screen.getAllByRole("radio");
    expect(radios[1]).toBeChecked();
  });

  it("deselects the previous row when a new one is selected", async () => {
    renderSingleSelection({ defaultSelected: true });

    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toBeChecked();

    // Click the second body row
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    await userEvent.click(bodyRows[1]);

    expect(radios[0]).not.toBeChecked();
    expect(radios[1]).toBeChecked();
  });

  it("selects a row via Space key", async () => {
    renderSingleSelection();

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[0].focus());
    await userEvent.keyboard(" ");

    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toBeChecked();
  });

  it("respects defaultSelected on initial render", () => {
    renderSingleSelection({ defaultSelected: true });
    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toBeChecked();
  });

  it("sets aria-selected on the selected row", async () => {
    renderSingleSelection();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    await userEvent.click(bodyRows[0]);

    expect(bodyRows[0]).toHaveAttribute("aria-selected", "true");
  });

  it("does not render select-all checkbox in single mode", () => {
    renderSingleSelection();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Single selection with parent/child rows
// ---------------------------------------------------------------------------

describe("Selection - single with nested rows", () => {
  /**
   * Two expanded parents, each with two children. The first parent is
   * selected by default so its children render selected. Radios follow DOM
   * order: [parentA, childA1, childA2, parentB, childB1, childB2].
   */
  function renderNestedSingleSelection() {
    return render(
      <StatefulTable
        selection="single"
        selectionColumnLabel="Selection options"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="parent-a" defaultExpanded defaultSelected>
            <TableCell>Parent A</TableCell>
          </TableRow>
          <TableRow id="child-a1" subRow>
            <TableCell>Child A1</TableCell>
          </TableRow>
          <TableRow id="child-a2" subRow>
            <TableCell>Child A2</TableCell>
          </TableRow>
          <TableRow id="parent-b" defaultExpanded>
            <TableCell>Parent B</TableCell>
          </TableRow>
          <TableRow id="child-b1" subRow>
            <TableCell>Child B1</TableCell>
          </TableRow>
          <TableRow id="child-b2" subRow>
            <TableCell>Child B2</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );
  }

  /**
   * Selectable parent rows expose `aria-selected`; their child (sub) rows
   * carry the selected styling via `data-state-parent-selected`. Body rows are
   * returned in DOM order: [parentA, childA1, childA2, parentB, childB1,
   * childB2].
   */
  function getBodyRows() {
    return screen.getAllByRole("row").filter(r => r.getAttribute("aria-level"));
  }
  const parentSelected = (row: HTMLElement) =>
    row.getAttribute("aria-selected") === "true";
  const childSelected = (row: HTMLElement) =>
    row.getAttribute("data-state-parent-selected") === "true";

  it("keeps children selected when re-clicking an already-selected parent", async () => {
    renderNestedSingleSelection();

    let rows = getBodyRows();
    // Parent A and its children start selected via defaultSelected propagation.
    expect(parentSelected(rows[0])).toBe(true);
    expect(childSelected(rows[1])).toBe(true);
    expect(childSelected(rows[2])).toBe(true);

    await userEvent.click(rows[0]); // Re-click already-selected Parent A

    rows = getBodyRows();
    expect(parentSelected(rows[0])).toBe(true);
    expect(childSelected(rows[1])).toBe(true);
    expect(childSelected(rows[2])).toBe(true);
  });

  it("moves selection to a new parent's subtree and deselects the previous one", async () => {
    renderNestedSingleSelection();

    await userEvent.click(getBodyRows()[3]); // Click Parent B

    const rows = getBodyRows();
    // Parent B subtree selected.
    expect(parentSelected(rows[3])).toBe(true);
    expect(childSelected(rows[4])).toBe(true);
    expect(childSelected(rows[5])).toBe(true);
    // Parent A subtree deselected.
    expect(parentSelected(rows[0])).toBe(false);
    expect(childSelected(rows[1])).toBe(false);
    expect(childSelected(rows[2])).toBe(false);
  });

  it("selects a previously unselected parent and all of its children", async () => {
    renderNestedSingleSelection();

    expect(parentSelected(getBodyRows()[3])).toBe(false);
    await userEvent.click(getBodyRows()[3]); // Click previously unselected Parent B

    const rows = getBodyRows();
    expect(parentSelected(rows[3])).toBe(true);
    expect(childSelected(rows[4])).toBe(true);
    expect(childSelected(rows[5])).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Multiple selection
// ---------------------------------------------------------------------------

describe("Selection - multiple", () => {
  function renderMultipleSelection({
    defaultSelected,
  }: { defaultSelected?: boolean } = {}) {
    return render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection options"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1" defaultSelected={defaultSelected}>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
          <TableRow id="row-3">
            <TableCell>Charlie</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );
  }

  it("renders checkboxes for each row plus a select-all", () => {
    renderMultipleSelection();
    const checkboxes = screen.getAllByRole("checkbox");
    // 1 select-all + 3 row checkboxes
    expect(checkboxes.length).toBe(4);
  });

  it("toggles a checkbox when clicking a row", async () => {
    renderMultipleSelection();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    await userEvent.click(bodyRows[0]);

    const checkboxes = screen.getAllByRole("checkbox");
    // First checkbox is select-all, row checkboxes start at index 1
    expect(checkboxes[1]).toBeChecked();
  });

  it("select-all checkbox selects all rows", async () => {
    renderMultipleSelection();
    const selectAll = screen.getByRole("checkbox", { name: "Select all" });

    await userEvent.click(selectAll);

    const checkboxes = screen.getAllByRole("checkbox");
    // All row checkboxes (indices 1..3) should be checked
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).toBeChecked();
    expect(checkboxes[3]).toBeChecked();
  });

  it("select-all checkbox deselects all rows when all are selected", async () => {
    renderMultipleSelection();
    const selectAll = screen.getByRole("checkbox", { name: "Select all" });

    // Select all first
    await userEvent.click(selectAll);
    // Then deselect all
    await userEvent.click(selectAll);

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[1]).not.toBeChecked();
    expect(checkboxes[2]).not.toBeChecked();
    expect(checkboxes[3]).not.toBeChecked();
  });

  it("shows indeterminate state when some rows are selected", async () => {
    renderMultipleSelection();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    // Select only the first row
    await userEvent.click(bodyRows[0]);

    const selectAll = screen.getByRole("checkbox", { name: "Select all" });
    // Indeterminate is represented as checked="mixed" in the Checkbox component
    expect(selectAll).toHaveAttribute("data-state", "indeterminate");
  });

  it("Ctrl+A checks all rows", async () => {
    renderMultipleSelection();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[0].focus());
    await userEvent.keyboard("{Control>}a{/Control}");

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).toBeChecked();
    expect(checkboxes[3]).toBeChecked();
  });

  it("Space key toggles selection on body row", async () => {
    renderMultipleSelection();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[1].focus());
    await userEvent.keyboard(" ");

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[2]).toBeChecked();
  });

  it("defaultSelectedAll becomes indeterminate when some rows have defaultSelected", () => {
    render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection options"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1" defaultSelected>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    const selectAll = screen.getByRole("checkbox", { name: "Select all" });
    expect(selectAll).toHaveAttribute("data-state", "indeterminate");
  });

  it("defaultSelectedAll becomes true when all rows have defaultSelected", () => {
    render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection options"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1" defaultSelected>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2" defaultSelected>
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    const selectAll = screen.getByRole("checkbox", { name: "Select all" });
    expect(selectAll).toBeChecked();
  });

  it("non-selectable rows do not get checkboxes", () => {
    render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection options"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1" selectable={false}>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    // 1 select-all + 1 row checkbox (non-selectable row has none)
    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes.length).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// Expand/collapse
// ---------------------------------------------------------------------------

describe("Expand/collapse", () => {
  function renderCollapsible({
    defaultExpanded = false,
  }: { defaultExpanded?: boolean } = {}) {
    return render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="parent" defaultExpanded={defaultExpanded}>
            <TableCell>Parent</TableCell>
          </TableRow>
          <TableRow subRow>
            <TableCell>Child 1</TableCell>
          </TableRow>
          <TableRow subRow>
            <TableCell>Child 2</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Standalone</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }

  it("hides subrows by default when parent is collapsed", () => {
    renderCollapsible({ defaultExpanded: false });

    // "Child 1" and "Child 2" rows should be hidden
    const allRows = screen.getAllByRole("row", { hidden: true });
    const hiddenRows = allRows.filter(r => r.hidden);
    expect(hiddenRows.length).toBe(2);
  });

  it("shows subrows when parent has defaultExpanded", () => {
    renderCollapsible({ defaultExpanded: true });
    expect(screen.getByText("Child 1")).toBeVisible();
    expect(screen.getByText("Child 2")).toBeVisible();
  });

  it("expands subrows when clicking the chevron button", async () => {
    renderCollapsible({ defaultExpanded: false });

    // The chevron is an IconButton rendered as="div" (aria-hidden), so we
    // locate it via its data attribute inside the parent row.
    const parentRow = screen
      .getAllByRole("row")
      .find(r => within(r).queryByText("Parent"));
    expect(parentRow).toBeDefined();

    // eslint-disable-next-line testing-library/no-node-access
    const toggleBtn = parentRow!.querySelector(
      "[data-polymorphic-component][aria-hidden='true']"
    )!;
    expect(toggleBtn).toBeTruthy();

    await userEvent.click(toggleBtn);

    expect(screen.getByText("Child 1")).toBeVisible();
    expect(screen.getByText("Child 2")).toBeVisible();
  });

  it("collapses subrows when clicking the chevron on an expanded row", async () => {
    renderCollapsible({ defaultExpanded: true });

    const parentRow = screen
      .getAllByRole("row")
      .find(r => within(r).queryByText("Parent"));
    // eslint-disable-next-line testing-library/no-node-access
    const toggleBtn = parentRow!.querySelector(
      "[data-polymorphic-component][aria-hidden='true']"
    )!;
    await userEvent.click(toggleBtn);

    const allRows = screen.getAllByRole("row", { hidden: true });
    const hiddenRows = allRows.filter(r => r.hidden);
    expect(hiddenRows.length).toBe(2);
  });

  it("toggles expand on double-click", async () => {
    renderCollapsible({ defaultExpanded: false });

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    const parentRow = bodyRows[0];

    await userEvent.dblClick(parentRow);

    expect(screen.getByText("Child 1")).toBeVisible();
    expect(screen.getByText("Child 2")).toBeVisible();
  });

  it("ArrowRight expands a collapsed row", async () => {
    renderCollapsible({ defaultExpanded: false });

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level") && !r.hidden);
    const parentRow = bodyRows[0];

    act(() => parentRow.focus());
    await userEvent.keyboard("{ArrowRight}");

    expect(screen.getByText("Child 1")).toBeVisible();
  });

  it("ArrowLeft collapses an expanded row", async () => {
    renderCollapsible({ defaultExpanded: true });

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level") && !r.hidden);
    const parentRow = bodyRows[0];

    act(() => parentRow.focus());
    await userEvent.keyboard("{ArrowLeft}");

    const allRows = screen.getAllByRole("row", { hidden: true });
    const hiddenRows = allRows.filter(r => r.hidden);
    expect(hiddenRows.length).toBe(2);
  });

  it("sets aria-expanded on collapsible rows", () => {
    renderCollapsible({ defaultExpanded: true });

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    const parentRow = bodyRows[0];
    expect(parentRow).toHaveAttribute("aria-expanded", "true");
  });

  it("does not set aria-expanded on non-collapsible rows", () => {
    renderCollapsible({ defaultExpanded: true });

    // Standalone row has no subrows, so no aria-expanded
    const standaloneRow = screen
      .getAllByRole("row")
      .find(r => within(r).queryByText("Standalone"));
    expect(standaloneRow).not.toHaveAttribute("aria-expanded");
  });
});

// ---------------------------------------------------------------------------
// Nested subrows
// ---------------------------------------------------------------------------

describe("Nested subrows", () => {
  function renderNestedRows() {
    return render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow defaultExpanded>
            <TableCell>Root</TableCell>
          </TableRow>
          <TableRow subRow defaultExpanded>
            <TableCell>Child</TableCell>
          </TableRow>
          <TableRow subRow={2}>
            <TableCell>Grandchild</TableCell>
          </TableRow>
          <TableRow subRow>
            <TableCell>Child 2</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }

  it("renders nested subrows with correct aria-level", () => {
    renderNestedRows();

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    // Root = level 1, Child = level 2, Grandchild = level 3, Child 2 = level 2
    expect(bodyRows[0]).toHaveAttribute("aria-level", "1");
    expect(bodyRows[1]).toHaveAttribute("aria-level", "2");
    expect(bodyRows[2]).toHaveAttribute("aria-level", "3");
    expect(bodyRows[3]).toHaveAttribute("aria-level", "2");
  });

  it("hides grandchild when parent child is collapsed", async () => {
    renderNestedRows();

    // Find the "Child" row and collapse it
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level") && !r.hidden);

    // The child row (level 2, expandable)
    const childRow = bodyRows.find(r => within(r).queryByText("Child"));
    expect(childRow).toBeTruthy();

    act(() => childRow!.focus());
    await userEvent.keyboard("{ArrowLeft}");

    // Grandchild should be hidden
    const grandchildRow = screen
      .getAllByRole("row", { hidden: true })
      .find(r => within(r).queryByText("Grandchild"));
    expect(grandchildRow).toBeTruthy();
    expect(grandchildRow!.hidden).toBe(true);
  });

  it("clamps subRow depth to prevent skipping levels", () => {
    // subRow={3} after a root row should be clamped to depth 1
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow defaultExpanded>
            <TableCell>Root</TableCell>
          </TableRow>
          <TableRow subRow={3}>
            <TableCell>Should be depth 1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    // The subRow={3} row should be clamped to level 2 (depth 1)
    expect(bodyRows[1]).toHaveAttribute("aria-level", "2");
  });
});

// ---------------------------------------------------------------------------
// Sub-row first cell colSpan
// ---------------------------------------------------------------------------

describe("Sub-row first cell colSpan", () => {
  function renderWithSubRow(subRowCells: React.ReactNode) {
    return render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
            <TableColumn>Tags</TableColumn>
            <TableColumn>Order</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow defaultExpanded>
            <TableCell>Root</TableCell>
            <TableCell>Tag</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
          <TableRow subRow>{subRowCells}</TableRow>
        </TableBody>
      </Table>
    );
  }

  function cellOf(text: string) {
    return screen.getByRole("gridcell", { name: text });
  }

  it("spans the chevron column plus one data column by default", () => {
    renderWithSubRow([
      <TableCell key="a">Child</TableCell>,
      <TableCell key="b">Child tag</TableCell>,
      <TableCell key="c">2</TableCell>,
    ]);

    expect(cellOf("Child")).toHaveAttribute("colspan", "2");
    expect(cellOf("Child tag")).not.toHaveAttribute("colspan");
  });

  it("adds the chevron column to a full-width consumer colSpan", () => {
    renderWithSubRow(<TableCell colSpan={3}>No items</TableCell>);

    expect(cellOf("No items")).toHaveAttribute("colspan", "4");
  });

  it("adds the chevron column to a partial consumer colSpan", () => {
    renderWithSubRow([
      <TableCell key="a" colSpan={2}>
        Wide child
      </TableCell>,
      <TableCell key="b">3</TableCell>,
    ]);

    expect(cellOf("Wide child")).toHaveAttribute("colspan", "3");
  });

  it("falls back to the default span for a non-positive colSpan", () => {
    renderWithSubRow(<TableCell colSpan={0}>Zero span</TableCell>);

    expect(cellOf("Zero span")).toHaveAttribute("colspan", "2");
  });
});

// ---------------------------------------------------------------------------
// Sorting
// ---------------------------------------------------------------------------

describe("Sorting", () => {
  function renderSortable() {
    return render(
      <StatefulTable>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
            <TableColumn id="value">Value</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alpha</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Beta</TableCell>
            <TableCell>2</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );
  }

  it("renders sort icon on sortable columns", () => {
    renderSortable();
    // The sortable column should have aria-sort
    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");
    expect(nameColumn).toHaveAttribute("aria-sort", "none");
  });

  it("does not set aria-sort on non-sortable columns", () => {
    renderSortable();
    // eslint-disable-next-line testing-library/no-node-access
    const valueColumn = screen.getByText("Value").closest("th");
    expect(valueColumn).not.toHaveAttribute("aria-sort");
  });

  it("clicking sortable column cycles to ascending", async () => {
    renderSortable();
    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");

    await userEvent.click(nameColumn!);

    expect(nameColumn).toHaveAttribute("aria-sort", "ascending");
  });

  it("clicking sortable column again cycles to descending", async () => {
    renderSortable();
    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");

    await userEvent.click(nameColumn!); // ascending
    await userEvent.click(nameColumn!); // descending

    expect(nameColumn).toHaveAttribute("aria-sort", "descending");
  });

  it("third click cycles back to ascending", async () => {
    renderSortable();
    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");

    await userEvent.click(nameColumn!); // ascending
    await userEvent.click(nameColumn!); // descending
    await userEvent.click(nameColumn!); // ascending

    expect(nameColumn).toHaveAttribute("aria-sort", "ascending");
  });

  it("Enter key triggers sort", async () => {
    renderSortable();
    // eslint-disable-next-line testing-library/no-node-access
    const nameCell = screen.getByText("Name").closest("[tabindex]");

    // eslint-disable-next-line @typescript-eslint/no-floating-promises, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call
    act(() => nameCell!.focus());
    await userEvent.keyboard("{Enter}");

    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");
    expect(nameColumn).toHaveAttribute("aria-sort", "ascending");
  });

  it("renders with defaultOrder", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable defaultOrder="descending">
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alpha</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");
    expect(nameColumn).toHaveAttribute("aria-sort", "descending");
  });
});

// ---------------------------------------------------------------------------
// Loading state
// ---------------------------------------------------------------------------

describe("Loading state", () => {
  it("renders skeleton cells when loading with existing rows", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
            <TableColumn>Value</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody loading loadingLabel="Loading">
          <TableRow>
            <TableCell>Alpha</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // When loading, each cell of the rendered row shows a skeleton with
    // the loading label. The row has 2 cells → 2 skeletons.
    const skeletons = screen.getAllByLabelText("Loading");
    expect(skeletons).toHaveLength(2);
  });

  it("renders empty loading rows when no children are present", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
            <TableColumn>Value</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody loading loadingLabel="Loading" emptyLoadingRows={3} />
      </Table>
    );

    // Should render 3 virtual rows, each with 2 skeleton cells
    const skeletons = screen.getAllByLabelText("Loading");
    expect(skeletons.length).toBe(6);
  });

  it("defaults to 5 empty loading rows", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody loading loadingLabel="Loading" />
      </Table>
    );

    const skeletons = screen.getAllByLabelText("Loading");
    expect(skeletons.length).toBe(5);
  });
});

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------

describe("Empty state", () => {
  it("renders empty message when no rows are present", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody
          emptyMessage={{
            title: "No data found",
            description: "Try adjusting filters",
          }}
        />
      </Table>
    );

    expect(screen.getByText("No data found")).toBeInTheDocument();
    expect(screen.getByText("Try adjusting filters")).toBeInTheDocument();
  });

  it("renders empty message with button", async () => {
    const onClick = jest.fn();
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody
          emptyMessage={{
            title: "No data",
            button: { label: "Retry", onClick },
          }}
        />
      </Table>
    );

    const button = screen.getByRole("button", { name: "Retry" });
    expect(button).toBeInTheDocument();

    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not render checkboxes or radios for empty table", () => {
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody
          emptyMessage={{
            title: "No data",
          }}
        />
      </Table>
    );

    // No row checkboxes should be rendered (the table is empty)
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Keyboard navigation
// ---------------------------------------------------------------------------

describe("Keyboard navigation", () => {
  function renderKeyboardTable() {
    return render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1">
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
          <TableRow id="row-3">
            <TableCell>Charlie</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  }

  it("ArrowDown moves focus to the next row", async () => {
    renderKeyboardTable();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[0].focus());
    await userEvent.keyboard("{ArrowDown}");

    expect(bodyRows[1]).toHaveFocus();
  });

  it("ArrowUp moves focus to the previous row", async () => {
    renderKeyboardTable();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[1].focus());
    await userEvent.keyboard("{ArrowUp}");

    expect(bodyRows[0]).toHaveFocus();
  });

  it("Home moves focus to the first row", async () => {
    renderKeyboardTable();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[2].focus());
    await userEvent.keyboard("{Home}");

    expect(bodyRows[0]).toHaveFocus();
  });

  it("End moves focus to the last row", async () => {
    renderKeyboardTable();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[0].focus());
    await userEvent.keyboard("{End}");

    expect(bodyRows[2]).toHaveFocus();
  });

  it("Space does not scroll (preventDefault) when row is focused", async () => {
    renderKeyboardTable();
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[0].focus());
    await userEvent.keyboard(" ");

    // The row should still have focus (Space didn't cause a scroll/blur)
    expect(bodyRows[0]).toHaveFocus();
  });
});

// ---------------------------------------------------------------------------
// Treegrid ARIA attributes
// ---------------------------------------------------------------------------

describe("Treegrid ARIA attributes", () => {
  it("sets role=treegrid on the table", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // getByRole("treegrid") would throw if missing, so instead assert the
    // table element has the exact role attribute and is the single match.
    const table = screen.getByRole("treegrid");
    expect(table).toHaveAttribute("role", "treegrid");
    expect(screen.getAllByRole("treegrid")).toHaveLength(1);
  });

  it("sets aria-multiselectable on multiple selection table", () => {
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const table = screen.getByRole("treegrid");
    expect(table).toHaveAttribute("aria-multiselectable", "true");
  });

  it("does not set aria-multiselectable=true on single selection table", () => {
    render(
      <Table
        selection="single"
        selectionColumnLabel="Selection"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const table = screen.getByRole("treegrid");
    // single selection sets aria-multiselectable="false"
    expect(table).not.toHaveAttribute("aria-multiselectable", "true");
  });

  it("sets aria-posinset and aria-setsize on body rows", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>First</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Second</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    expect(bodyRows[0]).toHaveAttribute("aria-posinset", "1");
    expect(bodyRows[0]).toHaveAttribute("aria-setsize", "2");
    expect(bodyRows[1]).toHaveAttribute("aria-posinset", "2");
    expect(bodyRows[1]).toHaveAttribute("aria-setsize", "2");
  });

  it("sets gridcell role on body cells", () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // Exactly one TableCell was rendered, assert the precise count so the
    // test fails loudly if gridcell role stops being applied to cells.
    const gridcells = screen.getAllByRole("gridcell");
    expect(gridcells).toHaveLength(1);
    expect(gridcells[0]).toHaveTextContent("Alice");
  });
});

// ---------------------------------------------------------------------------
// Selection with collapsible rows
// ---------------------------------------------------------------------------

describe("Selection with collapsible rows", () => {
  it("propagates selection to subrows when parent is selected (multiple)", async () => {
    render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="parent" defaultExpanded>
            <TableCell>Parent</TableCell>
          </TableRow>
          <TableRow subRow>
            <TableCell>Child 1</TableCell>
          </TableRow>
          <TableRow subRow>
            <TableCell>Child 2</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    // Click parent row to select
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    await userEvent.click(bodyRows[0]);

    // Subrows should have data-state-parent-selected
    const childRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("data-state-parent-selected"));
    expect(childRows.length).toBe(2);
  });

  it("renders single selection with collapsible rows", () => {
    render(
      <Table
        selection="single"
        selectionColumnLabel="Selection"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="parent" defaultExpanded defaultSelected>
            <TableCell>Parent</TableCell>
          </TableRow>
          <TableRow subRow>
            <TableCell>Child</TableCell>
          </TableRow>
          <TableRow id="other">
            <TableCell>Other</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // Radio should be checked for the parent
    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toBeChecked();
  });
});

// ---------------------------------------------------------------------------
// onStateChange callback
// ---------------------------------------------------------------------------

describe("onStateChange", () => {
  it("fires onStateChange when a row is selected", async () => {
    const user = userEvent.setup();
    const onStateChange = jest.fn();
    render(
      <Table
        selection="single"
        selectionColumnLabel="Selection"
        selectionInputLabel="Select"
        onStateChange={onStateChange}
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1">
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // Clear any calls from initial render
    onStateChange.mockClear();

    // Click the selection radio button to select the row
    const radio = screen.getByRole("radio", { name: "Select" });
    await user.click(radio);

    // onStateChange emits React setState-style functional updaters. To
    // verify the emitted state shape, invoke the latest updater against
    // a blank initial state and assert the resulting state reflects the
    // row that was just selected.
    expect(onStateChange).toHaveBeenCalled();
    type TableSelectionState = {
      selectedId: string | null;
      selectedIds: string[];
    };
    const calls = onStateChange.mock.calls as Array<
      [(prev: TableSelectionState) => TableSelectionState]
    >;
    const latestUpdater = calls[calls.length - 1][0];
    const resolved = latestUpdater({ selectedId: null, selectedIds: [] });
    expect(resolved).toEqual(expect.objectContaining({ selectedId: "row-1" }));
    // DOM should also reflect the selection.
    expect(radio).toBeChecked();
  });
});

// ---------------------------------------------------------------------------
// Selection column label (a11y)
// ---------------------------------------------------------------------------

describe("Selection column labels", () => {
  it("renders visually hidden selection column label in head for multiple selection", () => {
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection options"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(screen.getByText("Selection options")).toBeInTheDocument();
  });

  it("renders selection input labels on checkboxes", () => {
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select row"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    expect(
      screen.getByRole("checkbox", { name: "Select all" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("checkbox", { name: "Select row" })
    ).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// useTableState hook
// ---------------------------------------------------------------------------

describe("useTableState", () => {
  it("provides expand/collapse/toggle APIs", async () => {
    function TestComponent() {
      const {
        rows: _rows,
        onChange,
        expand,
        collapse,
        toggle,
      } = useTableState();

      return (
        <div>
          <Table onStateChange={onChange}>
            <TableHead>
              <TableRow>
                <TableColumn>Name</TableColumn>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow id="row-1" defaultExpanded={false}>
                <TableCell>Parent</TableCell>
              </TableRow>
              <TableRow subRow>
                <TableCell>Child</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <button type="button" onClick={() => expand("row-1")}>
            Expand
          </button>
          <button type="button" onClick={() => collapse("row-1")}>
            Collapse
          </button>
          <button type="button" onClick={() => toggle("row-1")}>
            Toggle
          </button>
        </div>
      );
    }

    render(<TestComponent />);

    // Initially collapsed, child hidden
    const allRows = screen.getAllByRole("row", { hidden: true });
    const childRow = allRows.find(r => within(r).queryByText("Child"));
    expect(childRow?.hidden).toBe(true);

    // Expand via API
    await userEvent.click(screen.getByText("Expand"));
    expect(childRow?.hidden).toBe(false);

    // Collapse via API
    await userEvent.click(screen.getByText("Collapse"));
    expect(childRow?.hidden).toBe(true);

    // Toggle via API
    await userEvent.click(screen.getByText("Toggle"));
    expect(childRow?.hidden).toBe(false);
  });

  it("provides select/check/uncheck/swap APIs for multiple selection", async () => {
    function TestComponent() {
      const { onChange, check, uncheck, swap } = useTableState();

      return (
        <div>
          <Table
            selection="multiple"
            selectionColumnLabel="Selection"
            selectionAllInputLabel="Select all"
            selectionInputLabel="Select"
            onStateChange={onChange}
          >
            <TableHead>
              <TableRow>
                <TableColumn>Name</TableColumn>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow id="row-1">
                <TableCell>Alice</TableCell>
              </TableRow>
              <TableRow id="row-2">
                <TableCell>Bob</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <button type="button" onClick={() => check("row-1")}>
            Check Row 1
          </button>
          <button type="button" onClick={() => uncheck("row-1")}>
            Uncheck Row 1
          </button>
          <button type="button" onClick={() => swap("row-1")}>
            Swap Row 1
          </button>
          <button type="button" onClick={() => check()}>
            Check All
          </button>
          <button type="button" onClick={() => uncheck()}>
            Uncheck All
          </button>
        </div>
      );
    }

    render(<TestComponent />);

    // Check row 1
    await userEvent.click(screen.getByText("Check Row 1"));
    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[1]).toBeChecked(); // row-1 checkbox

    // Uncheck row 1
    await userEvent.click(screen.getByText("Uncheck Row 1"));
    expect(checkboxes[1]).not.toBeChecked();

    // Swap row 1 (should check it)
    await userEvent.click(screen.getByText("Swap Row 1"));
    expect(checkboxes[1]).toBeChecked();

    // Check all
    await userEvent.click(screen.getByText("Check All"));
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).toBeChecked();

    // Uncheck all
    await userEvent.click(screen.getByText("Uncheck All"));
    expect(checkboxes[1]).not.toBeChecked();
    expect(checkboxes[2]).not.toBeChecked();
  });

  it("provides sort API", async () => {
    function TestComponent() {
      const { onChange, sort } = useTableState();

      return (
        <div>
          <Table onStateChange={onChange}>
            <TableHead>
              <TableRow>
                <TableColumn id="name" sortable>
                  Name
                </TableColumn>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>Alice</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <button type="button" onClick={() => sort("name", "ascending")}>
            Sort Ascending
          </button>
          <button type="button" onClick={() => sort("name", "descending")}>
            Sort Descending
          </button>
          <button type="button" onClick={() => sort("name", "none")}>
            Sort None
          </button>
        </div>
      );
    }

    render(<TestComponent />);

    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");

    await userEvent.click(screen.getByText("Sort Ascending"));
    expect(nameColumn).toHaveAttribute("aria-sort", "ascending");

    await userEvent.click(screen.getByText("Sort Descending"));
    expect(nameColumn).toHaveAttribute("aria-sort", "descending");

    await userEvent.click(screen.getByText("Sort None"));
    expect(nameColumn).toHaveAttribute("aria-sort", "none");
  });
});

// ---------------------------------------------------------------------------
// Head row keyboard navigation with sortable + multiple selection
// ---------------------------------------------------------------------------

describe("ArrowUp from body to head", () => {
  it("moves focus to head when sortable columns exist", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[0].focus());
    await userEvent.keyboard("{ArrowUp}");

    // Focus should have moved to the head area
    // The head cell with the sortable column should gain focus
    // eslint-disable-next-line testing-library/no-node-access
    const nameCell = screen.getByText("Name").closest("[tabindex]");
    expect(nameCell).toHaveFocus();
  });

  it("moves focus to head when multiple selection checkbox exists", async () => {
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));

    act(() => bodyRows[0].focus());
    await userEvent.keyboard("{ArrowUp}");

    // The select-all checkbox should have received focus
    const selectAll = screen.getByRole("checkbox", { name: "Select all" });
    // eslint-disable-next-line testing-library/no-node-access
    expect(selectAll.closest("[tabindex]")).toHaveFocus();
  });
});

// ---------------------------------------------------------------------------
// Selection single: only one selected at a time (multiple defaultSelected)
// ---------------------------------------------------------------------------

describe("Single selection with multiple defaultSelected", () => {
  it("only the first defaultSelected is honored in single selection", () => {
    render(
      <Table
        selection="single"
        selectionColumnLabel="Selection"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1" defaultSelected>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2" defaultSelected>
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const radios = screen.getAllByRole("radio");
    // In single selection, the second defaultSelected should be cleared
    expect(radios[0]).toBeChecked();
    expect(radios[1]).not.toBeChecked();
  });
});

// ---------------------------------------------------------------------------
// Prevented state (empty body + loading)
// ---------------------------------------------------------------------------

describe("Prevented state", () => {
  it("does not allow selection on empty body", () => {
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody emptyMessage={{ title: "No data" }} />
      </Table>
    );

    // No checkboxes should be rendered
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("still shows select-all in head when loading with no rows but prevents row selection", () => {
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody loading loadingLabel="Loading" />
      </Table>
    );

    // The head row still shows the select-all checkbox even when loading
    // because `selectable` is true (isEmptyBody && !loading -> false when loading=true)
    const selectAll = screen.queryByRole("checkbox", { name: "Select all" });
    expect(selectAll).toBeInTheDocument();

    // But no row-level checkboxes should exist (virtual loading rows have no selection)
    const allCheckboxes = screen.getAllByRole("checkbox");
    expect(allCheckboxes.length).toBe(1); // only the select-all
  });
});

// ---------------------------------------------------------------------------
// Expand with selection propagation
// ---------------------------------------------------------------------------

describe("Expand propagates parent selection to revealed children", () => {
  it("reveals child rows inheriting parent selected state when expanding", async () => {
    render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="parent" defaultSelected>
            <TableCell>Parent</TableCell>
          </TableRow>
          <TableRow subRow>
            <TableCell>Child</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    // Parent is selected, child is hidden (collapsed). Expand the parent.
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level") && !r.hidden);
    const parentRow = bodyRows[0];

    act(() => parentRow.focus());
    await userEvent.keyboard("{ArrowRight}");

    // Child row should be visible and inherit parent's selected state
    const childRow = screen
      .getAllByRole("row")
      .find(r => within(r).queryByText("Child") && !r.hidden);
    expect(childRow).toBeTruthy();
    expect(childRow).toHaveAttribute("data-state-parent-selected", "true");
  });
});

// ---------------------------------------------------------------------------
// TableCell branch coverage
// ---------------------------------------------------------------------------

describe("TableCell branches", () => {
  it("applies noStretch class", () => {
    const { unmount } = render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell noStretch>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const withStretch = screen.getAllByRole("gridcell")[0].className;
    unmount();

    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const withoutStretch = screen.getAllByRole("gridcell")[0].className;

    expect(withStretch).not.toBe(withoutStretch);
  });

  it("renders numeric style via numeric prop", () => {
    const { unmount } = render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Value</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell numeric>42</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const withNumeric = screen.getByText("42").className;
    unmount();

    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn>Value</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>42</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
    const withoutNumeric = screen.getByText("42").className;

    expect(withNumeric).not.toBe(withoutNumeric);
  });

  /* eslint-disable testing-library/no-node-access, @typescript-eslint/no-floating-promises, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call */
  it("keyboard: ArrowDown on cell moves focus vertically", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
            <TableColumn id="val" sortable>
              Value
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Bob</TableCell>
            <TableCell>2</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // Focus a cell in the head row (sortable, so head cells are tabbable)
    const nameCell = screen.getByText("Name").closest("[tabindex]");
    act(() => nameCell!.focus());
    await userEvent.keyboard("{ArrowDown}");

    // Focus should have moved down from the head cell to a body cell in the same column
    expect(nameCell).not.toHaveFocus();
    const aliceCell = screen.getByText("Alice").closest("[tabindex]");
    expect(aliceCell).toHaveFocus();
  });

  it("keyboard: ArrowRight on cell moves focus horizontally", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
            <TableColumn id="val" sortable>
              Value
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const nameCell = screen.getByText("Name").closest("[tabindex]");
    act(() => nameCell!.focus());
    await userEvent.keyboard("{ArrowRight}");

    const valCell = screen.getByText("Value").closest("[tabindex]");
    expect(valCell).toHaveFocus();
  });

  it("keyboard: ArrowLeft on cell moves focus left", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
            <TableColumn id="val" sortable>
              Value
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const valCell = screen.getByText("Value").closest("[tabindex]");
    act(() => valCell!.focus());
    await userEvent.keyboard("{ArrowLeft}");

    const nameCell = screen.getByText("Name").closest("[tabindex]");
    expect(nameCell).toHaveFocus();
  });

  it("keyboard: Home on cell moves focus to first cell in row", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
            <TableColumn id="val" sortable>
              Value
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const valCell = screen.getByText("Value").closest("[tabindex]");
    act(() => valCell!.focus());
    await userEvent.keyboard("{Home}");

    const nameCell = screen.getByText("Name").closest("[tabindex]");
    expect(nameCell).toHaveFocus();
  });

  it("keyboard: End on cell moves focus to last cell in row", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
            <TableColumn id="val" sortable>
              Value
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
            <TableCell>1</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const nameCell = screen.getByText("Name").closest("[tabindex]");
    act(() => nameCell!.focus());
    await userEvent.keyboard("{End}");

    const valCell = screen.getByText("Value").closest("[tabindex]");
    expect(valCell).toHaveFocus();
  });

  it("keyboard: Ctrl+Home on cell moves focus to first cell in column", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // Focus the last body cell
    const gridcells = screen.getAllByRole("gridcell");
    const lastCell = gridcells[gridcells.length - 1];
    act(() => lastCell.focus());
    await userEvent.keyboard("{Control>}{Home}{/Control}");

    // Ctrl+Home moves focus to the first cell in the grid, the sortable
    // header "Name". Assert the positive destination, not only the move.
    const nameCell = screen.getByText("Name").closest("[tabindex]");
    expect(nameCell).toHaveFocus();
    expect(lastCell).not.toHaveFocus();
  });

  it("keyboard: Ctrl+End on cell moves focus to last cell in column", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    // Focus the head cell
    const nameCell = screen.getByText("Name").closest("[tabindex]");
    act(() => nameCell!.focus());
    await userEvent.keyboard("{Control>}{End}{/Control}");

    // Ctrl+End moves focus to the last data cell ("Bob"), assert the
    // positive destination, not just that focus left the header.
    const bobCell = screen.getByText("Bob").closest("[tabindex]");
    expect(bobCell).toHaveFocus();
    expect(nameCell).not.toHaveFocus();
  });

  it("keyboard: skips navigation when popup is expanded", async () => {
    render(
      <Table>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>
              <button
                type="button"
                aria-expanded="true"
                aria-haspopup="listbox"
                data-testid="popup-trigger"
              >
                Select
              </button>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

    const trigger = screen.getByTestId("popup-trigger");
    act(() => trigger.focus());
    // ArrowDown with expanded popup should not navigate the table
    await userEvent.keyboard("{ArrowDown}");
    expect(trigger).toHaveFocus();
  });
  /* eslint-enable testing-library/no-node-access, @typescript-eslint/no-floating-promises, @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call */
});

// ---------------------------------------------------------------------------
// TableStateContext branch coverage
// ---------------------------------------------------------------------------

describe("TableStateContext branches", () => {
  it("sort API with descending order uses reverse comparison", async () => {
    function TestComponent() {
      const { onChange, sort, sorted: _sorted } = useTableState();

      return (
        <div>
          <Table onStateChange={onChange}>
            <TableHead>
              <TableRow>
                <TableColumn id="name" sortable>
                  Name
                </TableColumn>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>Alice</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <button type="button" onClick={() => sort("name", "descending")}>
            Sort Desc
          </button>
          <button type="button" onClick={() => sort("name", "none")}>
            Sort None
          </button>
        </div>
      );
    }

    render(<TestComponent />);
    await userEvent.click(screen.getByText("Sort Desc"));
    // eslint-disable-next-line testing-library/no-node-access
    const nameColumn = screen.getByText("Name").closest("th");
    expect(nameColumn).toHaveAttribute("aria-sort", "descending");

    await userEvent.click(screen.getByText("Sort None"));
    expect(nameColumn).toHaveAttribute("aria-sort", "none");
  });

  it("swap toggles selectedAll between true and indeterminate", async () => {
    render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1">
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    // Select one row to get indeterminate
    const bodyRows = screen
      .getAllByRole("row")
      .filter(r => r.getAttribute("aria-level"));
    await userEvent.click(bodyRows[0]);

    const selectAll = screen.getByRole("checkbox", { name: "Select all" });
    expect(selectAll).toHaveAttribute("data-state", "indeterminate");

    // Now select the other row
    await userEvent.click(bodyRows[1]);
    expect(selectAll).toBeChecked();
  });

  it("uncheck row via API marks it unchecked", async () => {
    function TestComponent() {
      const { onChange, uncheck, check } = useTableState();
      return (
        <div>
          <Table
            selection="multiple"
            selectionColumnLabel="Selection"
            selectionAllInputLabel="Select all"
            selectionInputLabel="Select"
            onStateChange={onChange}
          >
            <TableHead>
              <TableRow>
                <TableColumn>Name</TableColumn>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow id="row-1" defaultSelected>
                <TableCell>Alice</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <button type="button" onClick={() => uncheck("row-1")}>
            Uncheck
          </button>
          <button type="button" onClick={() => check("row-1")}>
            Check
          </button>
        </div>
      );
    }

    render(<TestComponent />);
    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[1]).toBeChecked();

    await userEvent.click(screen.getByText("Uncheck"));
    expect(checkboxes[1]).not.toBeChecked();

    await userEvent.click(screen.getByText("Check"));
    expect(checkboxes[1]).toBeChecked();
  });

  it("select API for single selection", async () => {
    function TestComponent() {
      const { onChange, select } = useTableState();
      return (
        <div>
          <Table
            selection="single"
            selectionColumnLabel="Selection"
            selectionInputLabel="Select"
            onStateChange={onChange}
          >
            <TableHead>
              <TableRow>
                <TableColumn>Name</TableColumn>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow id="row-1">
                <TableCell>Alice</TableCell>
              </TableRow>
              <TableRow id="row-2">
                <TableCell>Bob</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <button type="button" onClick={() => select("row-2")}>
            Select Bob
          </button>
        </div>
      );
    }

    render(<TestComponent />);
    await userEvent.click(screen.getByText("Select Bob"));
    const radios = screen.getAllByRole("radio");
    expect(radios[1]).toBeChecked();
  });

  it("multiple selection: swapAll toggles all rows", async () => {
    render(
      <StatefulTable
        selection="multiple"
        selectionColumnLabel="Selection"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1">
            <TableCell>Alice</TableCell>
          </TableRow>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    const selectAll = screen.getByRole("checkbox", { name: "Select all" });

    // Click select-all to select all
    await userEvent.click(selectAll);
    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).toBeChecked();

    // Click again to deselect all (swapAll path)
    await userEvent.click(selectAll);
    expect(checkboxes[1]).not.toBeChecked();
    expect(checkboxes[2]).not.toBeChecked();
  });

  it("column state cleanup on unmount", () => {
    const { unmount } = render(
      <StatefulTable>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    // eslint-disable-next-line testing-library/no-node-access
    expect(screen.getByText("Name").closest("th")).toHaveAttribute(
      "aria-sort",
      "none"
    );

    // Exercise cleanup: unmount must remove the treegrid from the DOM, and
    // a subsequent mount must not leak the prior column state (re-asserts
    // the initial aria-sort=none).
    unmount();
    expect(screen.queryByRole("treegrid")).not.toBeInTheDocument();

    render(
      <StatefulTable>
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(screen.getByText("Name").closest("th")).toHaveAttribute(
      "aria-sort",
      "none"
    );
  });

  it("row state cleanup on unmount", () => {
    const { unmount } = render(
      <StatefulTable
        selection="single"
        selectionColumnLabel="Selection"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-1" defaultSelected>
            <TableCell>Alice</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );

    expect(screen.getAllByRole("radio")[0]).toBeChecked();
    // Exercise cleanup: after unmount the radio is gone; remounting does
    // not carry stale selection state into a new instance.
    unmount();
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();

    render(
      <StatefulTable
        selection="single"
        selectionColumnLabel="Selection"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn>Name</TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow id="row-2">
            <TableCell>Bob</TableCell>
          </TableRow>
        </TableBody>
      </StatefulTable>
    );
    // Newly-mounted instance has no defaultSelected → unchecked.
    expect(screen.getAllByRole("radio")[0]).not.toBeChecked();
  });
});

describe("Hover transitions", () => {
  const renderSortableTable = () =>
    render(
      <Table
        selection="multiple"
        selectionColumnLabel="Selection options"
        selectionAllInputLabel="Select all"
        selectionInputLabel="Select"
      >
        <TableHead>
          <TableRow>
            <TableColumn id="name" sortable>
              Name
            </TableColumn>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>Alpha</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );

  it.each([
    ["sortable header", "Name", "th"],
    ["body cell", "Alpha", "td"],
  ])(
    "eases only the %s fill, on the large-surface hover timing",
    (_, text, tag) => {
      renderSortableTable();

      // eslint-disable-next-line testing-library/no-node-access
      const style = getComputedStyle(screen.getByText(text).closest(tag)!);

      expect(style.transitionProperty).toBe("background-color");
      expect(style.transitionDuration).toBe(themeVars.animation.hover.lg);
      expect(style.transitionTimingFunction).toBe(
        themeVars.animation.easing.easeInOutQuad
      );
    }
  );
});
