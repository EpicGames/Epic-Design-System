import React from "react";
import { cx } from "classix";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";
import SearchInput from "@epicgames/eds-react/SearchInput";
import {
  commonTests,
  renderControlled,
} from "../../../../tests/common-test-utils";
import { xButtonConstruction } from "../XButton/xButtonConstruction";
import { searchInputConstruction } from "./searchInputConstruction";

commonTests(<SearchInput label="Search" clearLabel="Clear" value="" />);

it("can be cleared", async () => {
  const { onChange } = renderControlled(
    <SearchInput label="Search" clearLabel="Clear" value="initial" />
  );
  expect(screen.getByDisplayValue("initial")).toBeInTheDocument();
  expect(screen.getByRole("searchbox")).toHaveValue("initial");
  await userEvent.click(screen.getByLabelText("Clear"));
  expect(screen.queryByDisplayValue("initial")).not.toBeInTheDocument();
  expect(screen.getByRole("searchbox")).toHaveValue("");
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith("");
});

describe("form tests", () => {
  it("input has correct attributes", () => {
    render(
      <form data-testid="form">
        <SearchInput
          name="test"
          value="text"
          label="placeholder"
          clearLabel="Clear"
        />
      </form>
    );
    const form = screen.getByTestId("form");
    expect(new FormData(form as HTMLFormElement).get("test")).toEqual("text");
  });
});

describe("disabled", () => {
  it("disables the input", () => {
    render(<SearchInput label="Search" clearLabel="Clear" value="" disabled />);
    expect(screen.getByRole("searchbox")).toBeDisabled();
  });
});

describe("onClear", () => {
  it("calls onClear instead of onChange when clear button is pressed", async () => {
    const onClear = jest.fn();
    const onChange = jest.fn();
    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        onClear={onClear}
        onChange={onChange}
      />
    );
    await userEvent.click(screen.getByLabelText("Clear"));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("clearButtonProps", () => {
  it("forwards props to the clear button", () => {
    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        clearButtonProps={{ "data-testid": "clear" }}
      />
    );
    expect(screen.getByTestId("clear")).toBe(screen.getByLabelText("Clear"));
  });

  it("forwards navigation-management props that SearchInput does not set", async () => {
    const onFocus = jest.fn();
    const onKeyDown = jest.fn();
    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        clearButtonProps={{
          tabIndex: 3,
          "data-nav-target": "clear",
          onFocus,
          onKeyDown,
        }}
      />
    );
    const clearButton = screen.getByLabelText("Clear");
    expect(clearButton).toHaveAttribute("tabindex", "3");
    expect(clearButton).toHaveAttribute("data-nav-target", "clear");

    clearButton.focus();
    expect(onFocus).toHaveBeenCalledTimes(1);

    await userEvent.keyboard("{ArrowDown}");
    expect(onKeyDown).toHaveBeenCalledTimes(1);
  });

  it("forwards a ref to the clear button element", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        clearButtonProps={{ ref }}
      />
    );
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toBe(screen.getByLabelText("Clear"));
  });

  it("does not let a consumer onClick replace the clear behavior", async () => {
    const consumerOnClick = jest.fn();
    const { onChange } = renderControlled(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="initial"
        clearButtonProps={{ onClick: consumerOnClick }}
      />
    );
    await userEvent.click(screen.getByLabelText("Clear"));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("");
    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(consumerOnClick).not.toHaveBeenCalled();
  });

  it("does not let a consumer onClick replace onClear", async () => {
    const consumerOnClick = jest.fn();
    const onClear = jest.fn();
    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        onClear={onClear}
        clearButtonProps={{ onClick: consumerOnClick }}
      />
    );
    await userEvent.click(screen.getByLabelText("Clear"));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(consumerOnClick).not.toHaveBeenCalled();
  });

  it("does not let a consumer aria-label replace the localized clear label", () => {
    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        clearButtonProps={{ "aria-label": "Something else" }}
      />
    );
    expect(screen.getByLabelText("Clear")).toBeInTheDocument();
    expect(screen.queryByLabelText("Something else")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Clear" })).toBeInTheDocument();
  });

  it("does not let a consumer disabled change the disabled state", () => {
    const { unmount } = render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        clearButtonProps={{ disabled: true }}
      />
    );
    expect(screen.getByLabelText("Clear")).toBeEnabled();
    unmount();

    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        disabled
        clearButtonProps={{ disabled: false }}
      />
    );
    expect(screen.getByLabelText("Clear")).toBeDisabled();
  });

  it("does not let a consumer className, variant or size change the clear button styling", () => {
    const { unmount } = render(
      <SearchInput label="Search" clearLabel="Clear" value="text" />
    );
    const referenceClassName = screen.getByLabelText("Clear").className;
    unmount();

    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        clearButtonProps={{
          className: "consumer-class",
          variant: "ghost",
          size: "lg",
        }}
      />
    );
    expect(screen.getByLabelText("Clear")).toHaveClass(referenceClassName, {
      exact: true,
    });
    expect(screen.getByLabelText("Clear")).not.toHaveClass("consumer-class");
  });

  it("does not leak onto the root element", () => {
    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const { container } = render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        clearButtonProps={{ "data-testid": "clear" }}
      />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const root = container.firstChild as HTMLElement;
    expect(root).not.toHaveAttribute("clearbuttonprops");
    expect(root).not.toHaveAttribute("data-testid");
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it("has no effect when the value is empty and no clear button is rendered", () => {
    const { container } = render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value=""
        clearButtonProps={{ "data-testid": "clear", tabIndex: 3 }}
      />
    );
    expect(screen.queryByTestId("clear")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Clear")).not.toBeInTheDocument();
    // eslint-disable-next-line testing-library/no-node-access
    const root = container.firstChild as HTMLElement;
    expect(root).not.toHaveAttribute("data-testid");
    expect(root).not.toHaveAttribute("tabindex");
    expect(screen.getByRole("searchbox")).not.toHaveAttribute("data-testid");
    expect(screen.getByRole("searchbox")).not.toHaveAttribute("tabindex");
  });

  it("stays independent from inputProps", () => {
    render(
      <SearchInput
        label="Search"
        clearLabel="Clear"
        value="text"
        inputProps={{ "data-target": "input" }}
        clearButtonProps={{ "data-target": "clear-button" }}
      />
    );
    expect(screen.getByRole("searchbox")).toHaveAttribute(
      "data-target",
      "input"
    );
    expect(screen.getByLabelText("Clear")).toHaveAttribute(
      "data-target",
      "clear-button"
    );
  });
});

describe("size", () => {
  it("applies a distinct className for sm size compared to default md", () => {
    const { container: sm, unmount } = render(
      <SearchInput label="Search" clearLabel="Clear" value="" size="sm" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    const smClass = (sm.firstChild as HTMLElement).className;
    unmount();
    const { container: def } = render(
      <SearchInput label="Search" clearLabel="Clear" value="" />
    );
    // eslint-disable-next-line testing-library/no-node-access
    expect(smClass).not.toBe((def.firstChild as HTMLElement).className);
  });
});

describe("searchInputConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;
  const variants = ["highEmphasis", "lowEmphasis"] as const;
  const combinations = sizes.flatMap(size =>
    variants.map(variant => ({ size, variant }))
  );

  /* eslint-disable testing-library/no-node-access */
  it.each(combinations)(
    "matches the rendered root for size=$size variant=$variant",
    ({ size, variant }) => {
      const { container } = render(
        <SearchInput
          label="Search"
          clearLabel="Clear"
          value=""
          size={size}
          variant={variant}
        />
      );
      expect(container.firstElementChild).toHaveAttribute(
        "class",
        searchInputConstruction.root({ size, variant })
      );
    }
  );

  it("matches the rendered input and search icon", () => {
    render(<SearchInput label="Search" clearLabel="Clear" value="" />);
    const input = screen.getByRole("searchbox");
    expect(input).toHaveAttribute("class", searchInputConstruction.input);
    const icon = input.nextElementSibling;
    expect(icon).toHaveAttribute("class", searchInputConstruction.searchIcon);
  });

  it("matches the rendered clear button and its disabled attribute", () => {
    render(
      <SearchInput label="Search" clearLabel="Clear" value="text" disabled />
    );
    const clearButton = screen.getByLabelText("Clear");
    expect(clearButton).toHaveAttribute(
      "class",
      cx(
        searchInputConstruction.clearButton,
        xButtonConstruction.root({ variant: "solid", size: "xs" })
      )
    );
    expect(clearButton).toHaveAttribute("data-disabled", "true");
  });
  /* eslint-enable testing-library/no-node-access */
});
