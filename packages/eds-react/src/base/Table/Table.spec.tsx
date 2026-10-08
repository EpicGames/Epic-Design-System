import React from "react";
import { render, screen } from "@testing-library/react";
import { commonTests } from "../../../../../tests/common-test-utils";
import { textClasses } from "../../Text/textClasses.css";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableColumn,
  TableCell,
} from ".";

const template = () => (
  <Table>
    <TableHead>
      <TableRow>
        <TableColumn>Column</TableColumn>
      </TableRow>
    </TableHead>
    <TableBody>
      <TableRow>
        <TableCell>Cell</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

describe("<Table />", () => {
  commonTests(template());

  // Tripwire for the inline-link selector in `Link/Link.css.ts`, which excludes
  // table roots from the prose context list with `:not(table)`. That guard is
  // only exact while `Table` applies the `Text` recipe class to a literal
  // `<table>` element. If `Table` ever renders something else (a `div` with
  // `role="table"`, say), `:not(table)` silently stops discriminating and every
  // link in a table becomes an underlined inline link again.
  it("renders a literal <table> element carrying the Text recipe base class", () => {
    render(template());

    const table = screen.getByRole("table");

    expect(table.nodeName).toBe("TABLE");
    expect(table).toHaveClass(textClasses.root);
  });
});
