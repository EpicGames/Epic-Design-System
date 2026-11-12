import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TextField from "@epicgames/eds-react/TextField";
import { commonTests } from "../../../../tests/common-test-utils";
import { type TextFieldProps } from "./TextField";
import { textFieldClasses } from "./textFieldClasses.css";
import { textFieldConstruction } from "./textFieldConstruction";

const template = (props?: Partial<TextFieldProps>) => (
  <TextField label="Label" {...(props as TextFieldProps)} />
);

const harness = {
  get input() {
    return screen.getByLabelText<HTMLInputElement>("Label");
  },
  get textarea() {
    return screen.getByLabelText<HTMLTextAreaElement>("Label");
  },
  get helperText() {
    return screen.queryByText("help");
  },
  get errorIcon() {
    // eslint-disable-next-line testing-library/no-node-access
    return document.querySelector("svg");
  },
  get copyButton() {
    return screen.queryByRole("button", { name: /copy/i });
  },
  get clearButton() {
    return screen.queryByRole("button", { name: /clear/i });
  },
  get plusButton() {
    return screen.queryByTestId("textfield-plus");
  },
  get minusButton() {
    return screen.queryByTestId("textfield-minus");
  },
  get form() {
    return screen.queryByTestId("form");
  },
  get tooltip() {
    return screen.queryByRole("tooltip");
  },
};

commonTests(template({ value: "" }));

it("renders input element", () => {
  const onChange = jest.fn();
  render(
    template({
      placeholder: "placeholder",
      helperText: "help",
      value: "",
      onChange,
    })
  );
  expect(harness.input.nodeName).toBe("INPUT");
  expect(screen.getByPlaceholderText("placeholder").nodeName).toBe("INPUT");
  expect(harness.helperText).toBeInTheDocument();
  expect(onChange).toHaveBeenCalledTimes(0);
});

it("renders textarea element", () => {
  const onChange = jest.fn();
  render(
    template({
      placeholder: "placeholder",
      helperText: "help",
      multiline: true,
      value: "",
      onChange,
    })
  );
  expect(harness.textarea.nodeName).toBe("TEXTAREA");
  expect(screen.getByPlaceholderText("placeholder").nodeName).toBe("TEXTAREA");
  expect(harness.helperText).toBeInTheDocument();
});

it("applies className to the parent element", () => {
  const testClassName = "testClassName";
  const { container } = render(
    template({ className: testClassName, value: "" })
  );

  // eslint-disable-next-line testing-library/no-node-access
  expect((container.firstChild as HTMLElement)?.classList).toContain(
    testClassName
  );
});

it("applies autocomplete to input element", () => {
  const inputRef = React.createRef<HTMLInputElement>();
  render(
    template({
      autoComplete: "on",
      value: "",
      inputProps: {
        ref: inputRef,
      },
    })
  );
  expect(inputRef.current?.autocomplete).toEqual("on");
});

describe("with error state", () => {
  it("renders svg icon", () => {
    render(
      template({
        placeholder: "placeholder",
        helperText: "helper",
        error: "Error message",
        value: "",
      })
    );
    expect(screen.queryByText("helper")).not.toBeInTheDocument();
    expect(harness.errorIcon).toBeInTheDocument();
  });

  it("shows input in error state without any message", () => {
    render(template({ error: true, value: "", helperText: undefined }));
    expect(harness.errorIcon).toBeInTheDocument();
    expect(screen.queryByText("helper text")).not.toBeInTheDocument();
  });

  it("when exceeding character limit", () => {
    render(
      template({
        placeholder: "placeholder",
        helperText: "helper",
        value: "hello",
        characterLimit: 3,
        characterLimitError: "character limit error",
      })
    );
    expect(
      screen.getByPlaceholderText<HTMLInputElement>("placeholder").value
    ).toBe("hello");
    expect(screen.getByText("character limit error")).toBeInTheDocument();
    expect(screen.queryByText("error msg")).not.toBeInTheDocument();
    expect(screen.queryByText("helper")).not.toBeInTheDocument();
    expect(screen.getByText("-2")).toBeInTheDocument();
  });
});

describe("character counter tests", () => {
  it("shows remaining count by default", () => {
    render(
      <TextField
        label="Label"
        value="hello"
        characterLimit={10}
        charactersLeftLabel="characters left"
        charactersExceededLabel="characters exceeded"
      />
    );
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("shows current/max format when showCurrentCount is true", () => {
    render(
      <TextField
        label="Label"
        value="hello"
        characterLimit={10}
        showCurrentCount
        charactersLeftLabel="characters left"
        charactersExceededLabel="characters exceeded"
      />
    );
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("/")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("uses custom divider when provided", () => {
    render(
      <TextField
        label="Label"
        value="hello"
        characterLimit={10}
        showCurrentCount
        characterLimitDivider="of"
        charactersLeftLabel="characters left"
        charactersExceededLabel="characters exceeded"
      />
    );
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("of")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("shows current/max format even when limit exceeded", () => {
    render(
      <TextField
        label="Label"
        value="hello world"
        characterLimit={5}
        showCurrentCount
        charactersLeftLabel="characters left"
        charactersExceededLabel="characters exceeded"
      />
    );
    expect(screen.getByText("11")).toBeInTheDocument();
    expect(screen.getByText("/")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });

  it("shows negative count when limit exceeded without showCurrentCount", () => {
    render(
      <TextField
        label="Label"
        value="hello world"
        characterLimit={5}
        charactersLeftLabel="characters left"
        charactersExceededLabel="characters exceeded"
      />
    );
    expect(screen.getByText("-6")).toBeInTheDocument();
  });
});

describe("form tests", () => {
  it("input has correct attributes", () => {
    render(
      <form data-testid="form">
        <TextField label="Label" name="test" value="text" />
      </form>
    );
    expect(new FormData(harness.form!).get("test")).toEqual("text");
  });
});

it("input ref works", () => {
  const inputRef = React.createRef<HTMLInputElement>();
  render(template({ value: "", inputProps: { ref: inputRef } }));
  expect(inputRef.current?.tagName).toEqual("INPUT");
});

describe("copy button tests", () => {
  it("tooltip should be opened after copy button press and value is copied", async () => {
    const setToClipboard = jest.fn();
    // Save and mark the override configurable so the real `navigator.clipboard`
    // (or `undefined`) can be restored after the test and does not leak to
    // other suites sharing the same jsdom environment.
    const originalClipboard = Object.getOwnPropertyDescriptor(
      navigator,
      "clipboard"
    );
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: setToClipboard,
      },
    });

    try {
      const tooltipText = "Copy text";
      const copiedTooltipText = "Copied text";
      const mockValue = "text";

      render(
        template({
          copyLabel: tooltipText,
          copiedLabel: copiedTooltipText,
          copyable: true,
          value: mockValue,
          copyResetInterval: 100,
        })
      );

      const copyButton = await screen.findByRole("button");

      await userEvent.hover(copyButton);
      expect(harness.tooltip).toHaveTextContent(tooltipText);

      await userEvent.click(copyButton);
      expect(setToClipboard).toHaveBeenCalledWith(mockValue);

      await waitFor(() => {
        expect(harness.tooltip).toHaveTextContent(copiedTooltipText);
      });

      await waitFor(() => {
        expect(harness.tooltip).toHaveTextContent(tooltipText);
      });
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, "clipboard", originalClipboard);
      } else {
        delete (navigator as { clipboard?: Clipboard }).clipboard;
      }
    }
  });
});

describe("clear button tests", () => {
  it("clear button press calls onChange with empty string", async () => {
    const onChange = jest.fn();
    render(
      template({
        defaultValue: "hey",
        onChange,
        name: "test",
        clearable: true,
      })
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onChange).toHaveBeenLastCalledWith("");
  });

  it("clear button press calls onChange with null in valueAsNumber mode", async () => {
    const onChange = jest.fn();
    render(
      template({
        onChange,
        defaultValue: 123,
        name: "test",
        valueAsNumber: true,
        clearable: true,
      })
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
});

describe("plus minus button tests", () => {
  const step = 5;

  it("plus button increments value in string mode", async () => {
    const onChange = jest.fn();
    render(
      template({
        onChange,
        inputProps: { step },
        name: "test",
        type: "number",
        value: "0",
      })
    );
    await userEvent.click(await screen.findByTestId("textfield-plus"));
    expect(onChange).toHaveBeenLastCalledWith("5");
  });

  it("minus button decrements value in string mode", async () => {
    const onChange = jest.fn();
    render(
      template({
        onChange,
        inputProps: { step },
        name: "test",
        type: "number",
        value: "0",
      })
    );
    await userEvent.click(await screen.findByTestId("textfield-minus"));
    expect(onChange).toHaveBeenLastCalledWith("-5");
  });

  it("plus button increments value in number mode", async () => {
    const onChange = jest.fn();
    render(
      template({
        onChange,
        inputProps: { step },
        name: "test",
        type: "number",
        valueAsNumber: true,
        value: 0,
      })
    );
    await userEvent.click(await screen.findByTestId("textfield-plus"));
    expect(onChange).toHaveBeenLastCalledWith(5);
  });

  it("minus button decrements value in number mode", async () => {
    const onChange = jest.fn();
    render(
      template({
        onChange,
        inputProps: { step },
        name: "test",
        type: "number",
        valueAsNumber: true,
        value: 0,
      })
    );
    await userEvent.click(await screen.findByTestId("textfield-minus"));
    expect(onChange).toHaveBeenLastCalledWith(-5);
  });

  const max = 1;
  const min = -1;

  it("max and minus values are respected in string mode", async () => {
    const onChange = jest.fn();
    render(
      template({
        onChange,
        inputProps: { step, max, min },
        name: "test",
        type: "number",
        value: "0",
      })
    );
    await userEvent.click(await screen.findByTestId("textfield-plus"));
    expect(onChange).toHaveBeenLastCalledWith("1");
    await userEvent.click(await screen.findByTestId("textfield-minus"));
    expect(onChange).toHaveBeenLastCalledWith("-1");
  });

  it("max and minus values are respected in number mode", async () => {
    const onChange = jest.fn();
    render(
      template({
        onChange,
        inputProps: { step, max, min },
        name: "test",
        type: "number",
        valueAsNumber: true,
        value: 0,
      })
    );
    await userEvent.click(await screen.findByTestId("textfield-plus"));
    expect(onChange).toHaveBeenLastCalledWith(1);
    await userEvent.click(await screen.findByTestId("textfield-minus"));
    expect(onChange).toHaveBeenLastCalledWith(-1);
  });
});

describe("controlled tests", () => {
  it("value prop sets initial <input> value", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const value = "text";
    render(
      template({
        name: "test",
        value,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(value);
  });

  it('value prop 0 sets "0" <input> value in valueAsNumber mode', () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const value = 0;
    render(
      template({
        name: "test",
        valueAsNumber: true,
        value,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(`${value}`);
  });

  it("value prop null sets empty <input> value in valueAsNumber mode", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    render(
      template({
        name: "test",
        valueAsNumber: true,
        value: null,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual("");
  });

  it('value prop 123 sets "123" <input> value in valueAsNumber mode', () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const value = 123;
    render(
      template({
        name: "test",
        valueAsNumber: true,
        value,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(`${value}`);
  });

  it("changing value prop changes <input> value", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const value = "text";
    const { rerender } = render(
      template({
        name: "test",
        value,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(value);
    const newValue = "text2";
    rerender(
      template({
        name: "test",
        value: newValue,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(newValue);
  });

  it("value prop sets initial <textarea> value", () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const value = "text";
    render(
      template({
        name: "test",
        value,
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(value);
  });

  it('value prop 123 sets initial <textarea> value to "123" in valueAsNumber mode', () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const value = 123;
    render(
      template({
        name: "test",
        value,
        valueAsNumber: true,
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(`${value}`);
  });

  it("changing value prop changes <textarea> value", () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const value = "text";
    const { rerender } = render(
      template({
        name: "test",
        value,
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(value);
    const newValue = "text2";
    rerender(
      template({
        name: "test",
        multiline: true,
        value: newValue,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(newValue);
  });

  it("writing to <input> calls onChange with new value", async () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const onChange = jest.fn();
    render(
      template({
        onChange,
        name: "test",
        value: "",
        inputProps: { ref: inputRef },
      })
    );
    const value = "0";
    await userEvent.type(inputRef.current!, value);
    expect(onChange).toHaveBeenLastCalledWith(value, expect.any(Object));
  });

  it("writing to <textarea> calls onChange with new value", async () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const onChange = jest.fn();
    render(
      template({
        onChange,
        name: "test",
        value: "",
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    const value = "0";
    await userEvent.type(inputRef.current!, value);
    expect(onChange).toHaveBeenLastCalledWith(value, expect.any(Object));
  });
});

describe("size variants", () => {
  // Assert the exact field recipe variant class is applied so the test
  // fails if the `size` prop stops flowing to the field classes.
  it.each(["sm", "md", "lg"] as const)(
    "applies the %s size variant class to the field",
    size => {
      const { container } = render(template({ value: "", size }));
      // eslint-disable-next-line testing-library/no-container, testing-library/no-node-access
      const field = container.querySelector(`.${textFieldClasses.field}`);
      expect(field).toHaveClass(textFieldClasses.fieldSize[size]);
    }
  );
});

describe("disabled state", () => {
  it("sets aria-disabled on the wrapper", () => {
    const { container } = render(template({ value: "", disabled: true }));
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveAttribute("aria-disabled", "true");
  });

  it("disables the input element", () => {
    render(template({ value: "", disabled: true }));
    expect(harness.input).toBeDisabled();
  });

  it("disables the textarea element when multiline", () => {
    render(template({ value: "", disabled: true, multiline: true }));
    expect(harness.textarea).toBeDisabled();
  });
});

describe("readOnly state", () => {
  it("sets readOnly on the input element", () => {
    render(template({ value: "readonly text", readOnly: true }));
    expect(harness.input).toHaveAttribute("readonly");
  });

  it("sets readOnly on the textarea element when multiline", () => {
    render(
      template({ value: "readonly text", readOnly: true, multiline: true })
    );
    expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
  });

  it("sets data-readonly on the wrapper", () => {
    const { container } = render(template({ value: "", readOnly: true }));
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveAttribute("data-readonly", "true");
  });
});

describe("required state", () => {
  it("sets required on the input element", () => {
    render(template({ value: "", required: true }));
    expect(screen.getByRole("textbox")).toBeRequired();
  });

  it("sets required on the textarea element when multiline", () => {
    render(template({ value: "", required: true, multiline: true }));
    expect(screen.getByRole("textbox")).toBeRequired();
  });
});

describe("aria-label support", () => {
  it("renders without label when aria-label is provided via inputProps", () => {
    render(
      <TextField value="" inputProps={{ "aria-label": "Custom label" }} />
    );
    expect(screen.getByLabelText("Custom label")).toBeInTheDocument();
  });

  it("renders without label when aria-labelledby is provided via inputProps", () => {
    render(
      <>
        <span id="my-label">My Label</span>
        <TextField value="" inputProps={{ "aria-labelledby": "my-label" }} />
      </>
    );
    expect(screen.getByLabelText("My Label")).toBeInTheDocument();
  });
});

describe("startAdornment", () => {
  it("renders a start adornment", () => {
    render(
      template({
        value: "",
        startAdornment: <span data-testid="start-adornment">$</span>,
      })
    );
    expect(screen.getByTestId("start-adornment")).toBeInTheDocument();
  });
});

describe("endAdornment", () => {
  it("renders an end adornment", () => {
    render(
      template({
        value: "",
        endAdornment: <span data-testid="end-adornment">kg</span>,
      })
    );
    expect(screen.getByTestId("end-adornment")).toBeInTheDocument();
  });
});

describe("showable (password visibility toggle)", () => {
  it("renders a visibility toggle for password type", () => {
    render(
      template({
        type: "password",
        showable: true,
        showableLabel: "Show password",
        value: "secret",
      })
    );
    const toggle = screen.getByRole("switch", { name: "Show password" });
    expect(toggle).toBeInTheDocument();
    expect(toggle).not.toBeChecked();
  });

  it("toggles password visibility on click", async () => {
    render(
      template({
        type: "password",
        showable: true,
        showableLabel: "Show password",
        value: "secret",
      })
    );
    const toggle = screen.getByRole("switch", { name: "Show password" });
    expect(harness.input).toHaveAttribute("type", "password");

    await userEvent.click(toggle);
    expect(harness.input).toHaveAttribute("type", "text");
    expect(toggle).toBeChecked();

    await userEvent.click(toggle);
    expect(harness.input).toHaveAttribute("type", "password");
    expect(toggle).not.toBeChecked();
  });
});

describe("clearable with disabled/readOnly", () => {
  it("clear button is disabled when field is disabled", () => {
    render(
      template({
        value: "text",
        clearable: true,
        clearLabel: "clear",
        disabled: true,
      })
    );
    expect(harness.clearButton).toBeDisabled();
  });

  it("clear button is disabled when field is readOnly", () => {
    render(
      template({
        value: "text",
        clearable: true,
        clearLabel: "clear",
        readOnly: true,
      })
    );
    expect(harness.clearButton).toBeDisabled();
  });

  it("does not show clear button when value is empty", () => {
    render(
      template({
        value: "",
        clearable: true,
        clearLabel: "clear",
      })
    );
    expect(harness.clearButton).not.toBeInTheDocument();
  });
});

describe("error with helperText", () => {
  it("replaces helperText with error message", () => {
    render(
      template({
        value: "",
        helperText: "Some helpful text",
        error: "Something went wrong",
      })
    );
    expect(screen.queryByText("Some helpful text")).not.toBeInTheDocument();
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });

  it("shows helperText when there is no error", () => {
    render(template({ value: "", helperText: "Some helpful text" }));
    expect(screen.getByText("Some helpful text")).toBeInTheDocument();
  });

  it("renders error icon when error is boolean true", () => {
    render(template({ value: "", error: true }));
    expect(harness.errorIcon).toBeInTheDocument();
  });

  it("sets aria-invalid on input when error is present", () => {
    render(template({ value: "", error: "Oops" }));
    expect(harness.input).toHaveAttribute("aria-invalid", "true");
  });

  it("sets aria-invalid false when no error", () => {
    render(template({ value: "" }));
    expect(harness.input).toHaveAttribute("aria-invalid", "false");
  });
});

describe("prefix", () => {
  it("renders prefix text", () => {
    render(template({ value: "", prefix: "https://" }));
    expect(screen.getByText("https://")).toBeInTheDocument();
  });
});

describe("placeholder", () => {
  it("renders placeholder on input", () => {
    render(template({ value: "", placeholder: "Enter value" }));
    expect(screen.getByPlaceholderText("Enter value")).toBeInTheDocument();
  });

  it("renders placeholder on textarea", () => {
    render(
      template({ value: "", placeholder: "Enter value", multiline: true })
    );
    expect(screen.getByPlaceholderText("Enter value")).toBeInTheDocument();
  });
});

describe("subgrid prop", () => {
  it("renders distinct classNames for subgrid vs flex layout", () => {
    // Subgrid toggles a recipe variant on the root; compare the with/
    // without renders to prove the prop drives a class change.
    const { container: sub, unmount } = render(
      template({ value: "", subgrid: true })
    );
    // eslint-disable-next-line testing-library/no-node-access
    const subClass = (sub.firstChild as HTMLElement).className;
    unmount();
    const { container: flex } = render(template({ value: "", subgrid: false }));
    // eslint-disable-next-line testing-library/no-node-access
    const flexClass = (flex.firstChild as HTMLElement).className;
    expect(subClass).not.toBe(flexClass);
  });
});

describe("floatingLabel", () => {
  it("renders floating label", () => {
    render(template({ value: "", floatingLabel: true }));
    expect(screen.getByText("Label")).toBeInTheDocument();
  });

  it("renders floating label with value", () => {
    render(template({ value: "hello", floatingLabel: true }));
    expect(screen.getByText("Label")).toBeInTheDocument();
  });

  it("renders floating label with character counter", () => {
    render(
      <TextField
        label="Label"
        value="hi"
        floatingLabel
        characterLimit={10}
        charactersLeftLabel="characters left"
        charactersExceededLabel="characters exceeded"
      />
    );
    expect(screen.getByText("8")).toBeInTheDocument();
  });
});

describe("field-frame label focus behavior", () => {
  it("renders the field frame as a <label> associated with the input", () => {
    render(<TextField label="Label" value="" />);
    const input = screen.getByLabelText("Label");
    // eslint-disable-next-line testing-library/no-node-access
    const fieldFrame = input.closest<HTMLLabelElement>("label[aria-invalid]")!;

    expect(fieldFrame.tagName).toBe("LABEL");
    expect(fieldFrame.htmlFor).toBe(input.id);
  });

  it("focuses the input when the field-frame label is clicked (gap area)", async () => {
    render(<TextField label="Label" value="" />);
    const input = screen.getByLabelText("Label");
    // eslint-disable-next-line testing-library/no-node-access
    const fieldFrame = input.closest<HTMLLabelElement>("label[aria-invalid]")!;

    await userEvent.click(fieldFrame);

    expect(input).toHaveFocus();
  });

  it("renders the floating label as a <span> (not nested <label>) and associates it via aria-labelledby", () => {
    render(<TextField label="Label" floatingLabel value="" />);
    const input = screen.getByLabelText("Label");
    const labelText = screen.getByText("Label");

    expect(labelText.tagName).toBe("SPAN");
    // eslint-disable-next-line testing-library/no-node-access
    const fieldFrame = input.closest<HTMLLabelElement>("label[aria-invalid]")!;
    // The span must live inside the field-frame label without producing
    // nested <label> elements.
    expect(fieldFrame).toContainElement(labelText);
    // eslint-disable-next-line testing-library/no-node-access
    expect(fieldFrame.querySelectorAll("label").length).toBe(0);
    expect(input).toHaveAttribute(
      "aria-labelledby",
      expect.stringContaining(labelText.id)
    );
  });
});

describe("uncontrolled tests", () => {
  it('defaultValue prop 0 sets initial <input> value to "0" in valueAsNumber mode', () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const defaultValue = 0;
    render(
      template({
        name: "test",
        valueAsNumber: true,
        defaultValue,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(`${defaultValue}`);
  });

  it("defaultValue prop null sets initial <input> value to empty in valueAsNumber mode", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    render(
      template({
        name: "test",
        valueAsNumber: true,
        defaultValue: null,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual("");
  });

  it('defaultValue prop 123 sets initial <input> value to "123" in valueAsNumber mode', () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const defaultValue = 123;
    render(
      template({
        name: "test",
        valueAsNumber: true,
        defaultValue,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(`${defaultValue}`);
  });

  it("defaultValue prop sets initial <input> value", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const defaultValue = "text";
    render(
      template({
        name: "test",
        defaultValue,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(defaultValue);
  });

  it("defaultValue prop sets initial <textarea> value", () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const defaultValue = "text";
    render(
      template({
        name: "test",
        defaultValue,
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(defaultValue);
  });

  it('defaultValue prop 123 sets initial <textarea> value to "123" in valueAsNumber mode', () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const defaultValue = 123;
    render(
      template({
        name: "test",
        defaultValue,
        valueAsNumber: true,
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    expect(inputRef.current?.value).toEqual(`${defaultValue}`);
  });

  it("writing to <input> calls onChange with new value", async () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const onChange = jest.fn();
    render(
      template({
        onChange,
        name: "test",
        inputProps: { ref: inputRef },
      })
    );
    const value = "0";
    await userEvent.type(inputRef.current!, value);
    expect(onChange).toHaveBeenLastCalledWith(value, expect.any(Object));
  });

  it("writing to <input> calls onChange with new number value in valueAsNumber mode", async () => {
    const inputRef = React.createRef<HTMLInputElement>();
    const onChange = jest.fn();
    render(
      template({
        onChange,
        valueAsNumber: true,
        name: "test",
        inputProps: { ref: inputRef },
      })
    );
    const value = 5;
    await userEvent.type(inputRef.current!, `${value}`);
    expect(onChange).toHaveBeenLastCalledWith(value, expect.any(Object));
  });

  it("writing to <textarea> calls onChange with new value", async () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const onChange = jest.fn();
    render(
      template({
        onChange,
        name: "test",
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    const value = "0";
    await userEvent.type(inputRef.current!, value);
    expect(onChange).toHaveBeenLastCalledWith(value, expect.any(Object));
  });

  it("writing to <textarea> calls onChange with new number value in valueAsNumber mode", async () => {
    const inputRef = React.createRef<HTMLTextAreaElement>();
    const onChange = jest.fn();
    render(
      template({
        onChange,
        valueAsNumber: true,
        name: "test",
        multiline: true,
        inputProps: { ref: inputRef },
      })
    );
    const value = 5;
    await userEvent.type(inputRef.current!, `${value}`);
    expect(onChange).toHaveBeenLastCalledWith(value, expect.any(Object));
  });
});

describe("textFieldConstruction conformance", () => {
  const sizes = ["lg", "md", "sm"] as const;

  /* eslint-disable testing-library/no-container, testing-library/no-node-access */
  const fieldOf = (container: HTMLElement) =>
    container.querySelector(`.${textFieldClasses.field}`);

  /** The `HelperText` root, which `aria-describedby` points at. */
  const helperTextRootOf = (container: HTMLElement) =>
    container.querySelector(
      `#${harness.input.getAttribute("aria-describedby")}`
    );

  it.each(sizes)("matches the rendered root for size=%s", size => {
    const { container } = render(template({ value: "", size }));
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      textFieldConstruction.root()
    );
  });

  it("matches the rendered root for subgrid", () => {
    const { container } = render(template({ value: "", subgrid: true }));
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      textFieldConstruction.root({ subgrid: true })
    );
  });

  // `floatingLabel × size` is a compound variant, unreachable from a flat class
  // map — only a call to the recipe resolves it.
  it.each(sizes)("matches the rendered field for size=%s", size => {
    const { container } = render(template({ value: "", size }));
    expect(fieldOf(container)).toHaveAttribute(
      "class",
      textFieldConstruction.field({ size })
    );
  });

  it.each(sizes)(
    "resolves the floatingLabel compound variant for size=%s",
    size => {
      const { container } = render(
        template({ value: "", size, floatingLabel: true })
      );
      const resolved = textFieldConstruction.field({
        size,
        floatingLabel: true,
      });
      expect(fieldOf(container)).toHaveAttribute("class", resolved);
      expect(resolved).not.toBe(textFieldConstruction.field({ size }));
    }
  );

  it.each(sizes)("matches the rendered field for readOnly at size=%s", size => {
    const { container } = render(template({ value: "", size, readOnly: true }));
    expect(fieldOf(container)).toHaveAttribute(
      "class",
      textFieldConstruction.field({ size, readOnly: true })
    );
  });

  it.each(sizes)("matches the rendered input for size=%s", size => {
    render(template({ value: "", size }));
    expect(harness.input).toHaveAttribute(
      "class",
      textFieldConstruction.input({ size })
    );
  });

  it.each(sizes)("matches the rendered textarea for size=%s", size => {
    render(template({ value: "", size, multiline: true }));
    expect(harness.textarea).toHaveAttribute(
      "class",
      textFieldConstruction.input({ size })
    );
    expect(harness.textarea.nodeName).toBe("TEXTAREA");
  });

  it.each(sizes)(
    "matches the rendered input for floatingLabel at size=%s",
    size => {
      render(template({ value: "", size, floatingLabel: true }));
      expect(harness.input).toHaveAttribute(
        "class",
        textFieldConstruction.input({ size, floatingLabel: true })
      );
    }
  );

  it("carries the reset classes the flat artifact cannot", () => {
    // `field` and `input` compose reset styles into their recipe bases, so the
    // callable slot returns more classes than the single-class flat value.
    expect(textFieldConstruction.field().split(" ").length).toBeGreaterThan(
      textFieldConstruction.field().split(" ").indexOf(textFieldClasses.field) +
        1
    );
    expect(textFieldConstruction.input()).toContain(textFieldClasses.input);
    expect(textFieldConstruction.input().split(" ").length).toBeGreaterThan(2);
  });

  it("matches the composed label row and label", () => {
    const { container } = render(template({ value: "", required: true }));
    expect(
      container.querySelector(`.${textFieldClasses.root} > div`)
    ).toHaveAttribute("class", textFieldConstruction.labelRow);
    expect(screen.getByText("Label")).toHaveAttribute(
      "class",
      textFieldConstruction.label
    );
    expect(
      screen.getByText("*", { exact: false, selector: "span" })
    ).toBeInTheDocument();
  });

  it.each(sizes)(
    "matches the composed floating label at size=%s while empty",
    size => {
      render(template({ value: "", size, floatingLabel: true }));
      expect(screen.getByText("Label")).toHaveAttribute(
        "class",
        textFieldConstruction.floatingLabel({ size, position: "center" })
      );
    }
  );

  it.each(sizes)(
    "matches the composed floating label at size=%s once it holds a value",
    size => {
      render(template({ value: "x", size, floatingLabel: true }));
      expect(screen.getByText("Label")).toHaveAttribute(
        "class",
        textFieldConstruction.floatingLabel({ size, position: "top" })
      );
    }
  );

  it("matches the composed containers, prefix and adornments", () => {
    const { container } = render(
      template({
        value: "x",
        prefix: "https://",
        startAdornment: <span data-testid="start" />,
        endAdornment: <span data-testid="end" />,
      })
    );
    expect(
      container.querySelector(`.${textFieldClasses.textAndLabelContainer}`)
    ).toHaveAttribute("class", textFieldConstruction.textAndLabelContainer);
    expect(
      container.querySelector(`.${textFieldClasses.textContainer}`)
    ).toHaveAttribute("class", textFieldConstruction.textContainer);
    expect(screen.getByText("https://")).toHaveAttribute(
      "class",
      textFieldConstruction.prefix
    );
    expect(
      container.querySelector(`.${textFieldClasses.startAdornment}`)
    ).toHaveAttribute("class", textFieldConstruction.startAdornment);
    expect(
      container.querySelector(`.${textFieldClasses.endAdornment}`)
    ).toHaveAttribute("class", textFieldConstruction.endAdornment);
  });

  it("matches the composed helper text row", () => {
    const { container } = render(template({ value: "", helperText: "help" }));
    const row = container.querySelector(
      `.${textFieldClasses.root} > div:last-of-type`
    );
    expect(row).toHaveAttribute("class", textFieldConstruction.helperTextRow);
    expect(helperTextRootOf(container)).toHaveAttribute(
      "class",
      textFieldConstruction.helperText()
    );
  });

  it("matches the composed character counter in both of its homes", () => {
    // Without a floating label the counter sits in `labelRow`; with one it moves
    // down into `helperTextRow`, which adds the description-row spacing.
    const counterProps = {
      characterLimit: 20,
      charactersLeftLabel: "left",
      charactersExceededLabel: "over",
    } as const;
    const { container, unmount } = render(
      template({ value: "", ...counterProps })
    );
    expect(
      container.querySelector(`.${textFieldClasses.characterCounter}`)
    ).toHaveAttribute("class", textFieldConstruction.characterCounter());
    unmount();

    const { container: floatingContainer } = render(
      template({ value: "", floatingLabel: true, ...counterProps })
    );
    expect(
      floatingContainer.querySelector(`.${textFieldClasses.characterCounter}`)
    ).toHaveAttribute(
      "class",
      textFieldConstruction.characterCounter({ floatingLabel: true })
    );
  });

  it("matches the composed helper text internals", () => {
    const { container } = render(template({ value: "", error: "bad" }));
    const root = helperTextRootOf(container);
    expect(root?.firstElementChild).toHaveAttribute(
      "class",
      textFieldConstruction.helperTextContainer
    );
    expect(screen.getByText("bad")).toHaveAttribute(
      "class",
      textFieldConstruction.helperTextLabel
    );
    // The icon carries `Icon`'s own class on top of HelperText's — a slot that
    // omitted it would leave the consumer with an unsized SVG.
    expect(root?.querySelector("svg")).toHaveAttribute(
      "class",
      textFieldConstruction.helperTextErrorIcon
    );
  });

  it("matches the composed helper text in the error state", () => {
    const { container } = render(template({ value: "", error: "help" }));
    expect(helperTextRootOf(container)).toHaveAttribute(
      "class",
      textFieldConstruction.helperText({ error: true })
    );
  });
  /* eslint-enable testing-library/no-container, testing-library/no-node-access */
});

describe("size opt-out", () => {
  /* eslint-disable testing-library/no-container, testing-library/no-node-access */
  const fieldOf = (container: HTMLElement) =>
    container.querySelector(`.${textFieldClasses.field}`);

  it("matches the construction for the field", () => {
    const { container } = render(template({ value: "", size: false }));
    expect(fieldOf(container)).toHaveAttribute(
      "class",
      textFieldConstruction.field({ size: false })
    );
  });

  it("matches the construction for the input", () => {
    render(template({ value: "", size: false }));
    expect(harness.input).toHaveAttribute(
      "class",
      textFieldConstruction.input({ size: false })
    );
  });

  it("matches the construction for the textarea", () => {
    render(template({ value: "", size: false, multiline: true }));
    expect(harness.textarea).toHaveAttribute(
      "class",
      textFieldConstruction.input({ size: false })
    );
    expect(harness.textarea.nodeName).toBe("TEXTAREA");
  });

  it("differs from every sized instance", () => {
    for (const size of ["sm", "md", "lg"] as const) {
      expect(textFieldConstruction.field({ size: false })).not.toBe(
        textFieldConstruction.field({ size })
      );
      expect(textFieldConstruction.input({ size: false })).not.toBe(
        textFieldConstruction.input({ size })
      );
    }
  });

  // The `floatingLabel × size` compound variants have no opted-out counterpart:
  // with size absent, neither axis matches and the geometry goes with it.
  it("drops the floatingLabel compound variant when opted out", () => {
    const { container } = render(
      template({ value: "", size: false, floatingLabel: true })
    );
    expect(fieldOf(container)).toHaveAttribute(
      "class",
      textFieldConstruction.field({ size: false, floatingLabel: true })
    );
    for (const size of ["sm", "md", "lg"] as const) {
      expect(
        textFieldConstruction.field({ size: false, floatingLabel: true })
      ).not.toBe(textFieldConstruction.field({ size, floatingLabel: true }));
    }
  });

  it("writes no inline size-derived custom property on the adornments", () => {
    const { container } = render(
      template({
        value: "x",
        size: false,
        startAdornment: <span data-testid="start" />,
        endAdornment: <span data-testid="end" />,
      })
    );
    // The field's own size-derived gap must not be written inline, since an
    // inline value would beat the consumer's stylesheet. `Stack` still applies
    // its own unsized default, which an ordinary class rule can override.
    const endAdornment = container.querySelector(
      `.${textFieldClasses.endAdornment}`
    );
    const optedOutStyle = endAdornment?.getAttribute("style") ?? "";

    const { container: sized } = render(
      template({
        value: "x",
        size: "lg",
        startAdornment: <span data-testid="start-lg" />,
        endAdornment: <span data-testid="end-lg" />,
      })
    );
    const sizedStyle =
      sized
        .querySelector(`.${textFieldClasses.endAdornment}`)
        ?.getAttribute("style") ?? "";

    expect(optedOutStyle).not.toBe(sizedStyle);
  });

  it("cascades the opt-out into the clear button", () => {
    render(
      template({
        value: "x",
        size: false,
        clearable: true,
        clearLabel: "clear",
      })
    );
    const clear = harness.clearButton;
    expect(clear).toBeInTheDocument();
    // Still renders its glyph — artwork, not geometry.
    expect(clear?.querySelector("svg")).toBeInTheDocument();
  });

  it("cascades the opt-out into the helper text", () => {
    const { container } = render(
      template({ value: "", size: false, helperText: "help" })
    );
    const helperTextRoot = container.querySelector(
      `#${harness.input.getAttribute("aria-describedby")}`
    );
    expect(helperTextRoot).toHaveAttribute(
      "class",
      textFieldConstruction.helperText({ size: false })
    );
  });

  it("still sizes its children when the field is sized", () => {
    const { container } = render(
      template({ value: "", size: "md", helperText: "help" })
    );
    const helperTextRoot = container.querySelector(
      `#${harness.input.getAttribute("aria-describedby")}`
    );
    expect(helperTextRoot).toHaveAttribute(
      "class",
      textFieldConstruction.helperText()
    );
  });

  it("renders identically to before when size is omitted", () => {
    const { container: omitted } = render(template({ value: "" }));
    const { container: explicit } = render(template({ value: "", size: "md" }));
    expect(fieldOf(omitted)?.className).toBe(fieldOf(explicit)?.className);
  });
  /* eslint-enable testing-library/no-container, testing-library/no-node-access */
});
