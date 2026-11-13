import React from "react";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ComboboxAsync from "@epicgames/eds-react/ComboboxAsync";
import Button from "@epicgames/eds-react/Button";
import { commonTests } from "../../../../tests/common-test-utils";
import {
  chipBody,
  chipRemoveControl,
} from "../base/ComboBox/ComboBox.testUtils";
import {
  type ComboBoxProps as BaseComboBoxProps,
  type Option,
} from "../base/ComboBox";

// For some reason we need to pass a non-component template for commonTests to pass ref test
const template = (props, valueSearch?: boolean) => (
  <ComboboxAsync
    value={{
      value: 0,
      label: "zero",
    }}
    helperText="Helper text"
    label="Label text"
    debounceTime={0}
    name="selections"
    loadOptions={search =>
      new Promise<BaseComboBoxProps<number, false, true>["options"]>(resolve =>
        resolve(
          [
            {
              value: 0,
              label: "zero",
            },
            {
              value: 1,
              label: "one",
            },
            {
              value: 2,
              label: "two",
            },
          ].filter(({ label, value }) =>
            valueSearch
              ? value === parseInt(search)
              : label.toLowerCase().includes(search.toLowerCase())
          )
        )
      )
    }
    placeholder="Placeholder text"
    loadingLabel="loading"
    noOptionsLabel="no results"
    loadErrorLabel="connection error"
    {...props}
  />
);

const Template = ({ valueSearch, ...props }) => {
  const [value, setValue] = React.useState<number | null>(null);
  return template(
    {
      ...props,
      value,
      onChange: value => setValue(value as number),
    },
    valueSearch as boolean
  );
};

const harness = {
  get input() {
    return screen.getByTestId<HTMLInputElement>("combobox-input");
  },
  get form() {
    return screen.getByTestId<HTMLFormElement>("form");
  },
  get option() {
    return screen.getByRole<HTMLFormElement>("option");
  },
};

commonTests(template({}));

describe("search & form test", () => {
  it("search is not local based on label", async () => {
    render(<Template valueSearch={true} />);
    await userEvent.click(harness.input);
    await userEvent.keyboard("1");
    expect(harness.option).toBeInTheDocument();
  });
  it("input has correct attributes after selecting item", async () => {
    render(
      <form data-testid="form">
        <Template valueSearch={false} />
      </form>
    );
    await userEvent.click(harness.input);
    await userEvent.keyboard("one");
    await userEvent.click(harness.option);
    const formData = new FormData(harness.form);
    expect(formData.get("selections[value]")).toEqual("1");
  });
});

describe("Updating options", () => {
  it("resets options when switching between different loadOptions functions", async () => {
    const pokemonData = [
      { value: "Bulbasaur", label: "Bulbasaur" },
      { value: "Charmander", label: "Charmander" },
      { value: "Squirtle", label: "Squirtle" },
    ];

    const typeData = [
      { value: "Fire", label: "Fire" },
      { value: "Water", label: "Water" },
      { value: "Grass", label: "Grass" },
    ];

    const filterOptions = (
      options: Option<string | number>[],
      search: string
    ) =>
      options.filter(({ label }) =>
        label.toLowerCase().includes(search.toLowerCase())
      );

    const Switcher = () => {
      const [searchBy, setSearchBy] = React.useState("name");

      return (
        <div>
          <div>
            <Button onClick={() => setSearchBy("name")}>Search Pokemon</Button>
            <Button onClick={() => setSearchBy("type")}>Search Type</Button>
          </div>
          <div>
            {searchBy === "name"
              ? template({
                  loadOptions: (search: string) =>
                    new Promise<Option<string | number>[]>(resolve =>
                      resolve(filterOptions(pokemonData, search))
                    ),
                  placeholder: "Search Pokemon",
                  label: "Pokemon",
                  debounceTime: 0,
                })
              : template({
                  loadOptions: (search: string) =>
                    new Promise<Option<string | number>[]>(resolve =>
                      resolve(filterOptions(typeData, search))
                    ),
                  placeholder: "Search Type",
                  label: "Type",
                  debounceTime: 0,
                })}
          </div>
        </div>
      );
    };

    render(<Switcher />);

    const comboBoxInput = screen.getByTestId("combobox-input");

    await userEvent.click(comboBoxInput);

    await screen.findByText("Bulbasaur");
    await screen.findByText("Charmander");
    await screen.findByText("Squirtle");

    // Switch to Type search
    await userEvent.click(screen.getByText("Search Type"));

    await userEvent.click(comboBoxInput);

    // Check that the list of options is changed (wait for async load)
    expect(await screen.findByText("Fire")).toBeInTheDocument();
    expect(await screen.findByText("Water")).toBeInTheDocument();
    expect(await screen.findByText("Grass")).toBeInTheDocument();

    expect(screen.queryByText("Bulbasaur")).not.toBeInTheDocument();
    expect(screen.queryByText("Charmander")).not.toBeInTheDocument();
    expect(screen.queryByText("Squirtle")).not.toBeInTheDocument();
  });
});

describe("Loading state", () => {
  it("shows loadingLabel text while loadOptions is pending", async () => {
    let resolveLoad: (options: Option<number>[]) => void;
    const loadOptions = jest.fn(
      () =>
        new Promise<Option<number>[]>(resolve => {
          resolveLoad = resolve;
        })
    );

    render(
      template({
        loadOptions,
        loadingLabel: "Loading results...",
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    // The loadingLabel text should appear while the promise is pending
    await waitFor(() => {
      expect(screen.getByText("Loading results...")).toBeInTheDocument();
    });

    // Resolve the promise and verify loading text disappears
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      resolveLoad!([{ value: 1, label: "one" }]);
    });

    await waitFor(() => {
      expect(screen.queryByText("Loading results...")).not.toBeInTheDocument();
    });
  });
});

describe("Error state", () => {
  it("shows loadErrorLabel when loadOptions rejects", async () => {
    const loadOptions = jest.fn(() =>
      Promise.reject(new Error("Network error"))
    );

    render(
      template({
        loadOptions,
        loadErrorLabel: "Connection failed",
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    await waitFor(() => {
      expect(screen.getByText("Connection failed")).toBeInTheDocument();
    });
  });

  it("does not show error on AbortError", async () => {
    const loadOptions = jest.fn(() => {
      const error = new DOMException("The operation was aborted", "AbortError");
      return Promise.reject(error);
    });

    render(
      template({
        loadOptions,
        loadErrorLabel: "Connection failed",
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    // Wait for the loader to run and its promise to settle, then flush any
    // pending state updates. Using a deterministic signal avoids the flake
    // of a fixed setTimeout delay on slow CI.
    await waitFor(() => {
      expect(loadOptions).toHaveBeenCalled();
    });
    await act(async () => {
      await Promise.resolve();
    });

    expect(screen.queryByText("Connection failed")).not.toBeInTheDocument();
  });

  it("clears error state after a successful load", async () => {
    let callCount = 0;
    const loadOptions = jest.fn(() => {
      callCount++;
      if (callCount === 1) {
        return Promise.reject(new Error("Network error"));
      }
      return Promise.resolve<Option<number>[]>([{ value: 1, label: "one" }]);
    });

    render(
      template({
        loadOptions,
        loadErrorLabel: "Connection failed",
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    // Wait for error to appear
    await waitFor(() => {
      expect(screen.getByText("Connection failed")).toBeInTheDocument();
    });

    // Type something to trigger a new load
    await userEvent.keyboard("o");

    // Error should be cleared after successful load
    await waitFor(() => {
      expect(screen.queryByText("Connection failed")).not.toBeInTheDocument();
    });
  });
});

describe("Debounce", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("calls loadOptions after debounceTime elapses", async () => {
    const loadOptions = jest.fn(() =>
      Promise.resolve<Option<number>[]>([{ value: 1, label: "one" }])
    );

    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(
      template({
        loadOptions,
        value: null,
        debounceTime: 300,
      })
    );

    await user.click(harness.input);
    // Initial load from mount effect fires after 300ms debounce
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      jest.advanceTimersByTime(300);
    });
    const initialCallCount = loadOptions.mock.calls.length;

    // Type a character
    await user.keyboard("o");

    // loadOptions should NOT be called immediately after typing
    expect(loadOptions).toHaveBeenCalledTimes(initialCallCount);

    // Advance time just before debounce
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      jest.advanceTimersByTime(299);
    });
    expect(loadOptions).toHaveBeenCalledTimes(initialCallCount);

    // Advance past the debounce threshold
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      jest.advanceTimersByTime(1);
    });

    expect(loadOptions).toHaveBeenCalledTimes(initialCallCount + 1);
    expect(loadOptions).toHaveBeenLastCalledWith("o", expect.any(AbortSignal));
  });

  it("resets debounce timer on consecutive input changes", async () => {
    const loadOptions = jest.fn(() =>
      Promise.resolve<Option<number>[]>([{ value: 1, label: "one" }])
    );

    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

    render(
      template({
        loadOptions,
        value: null,
        debounceTime: 300,
      })
    );

    await user.click(harness.input);
    // Let initial mount debounce fire
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      jest.advanceTimersByTime(300);
    });
    const initialCallCount = loadOptions.mock.calls.length;

    // Type first character
    await user.keyboard("o");

    // Advance 200ms (before debounce finishes)
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      jest.advanceTimersByTime(200);
    });

    // Type second character: resets the debounce
    await user.keyboard("n");

    // Advance another 200ms, 200ms after second keystroke but only 400ms total
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      jest.advanceTimersByTime(200);
    });

    // loadOptions should NOT have been called yet for the typed input
    expect(loadOptions).toHaveBeenCalledTimes(initialCallCount);

    // Advance remaining 100ms to hit 300ms from last keystroke
    // eslint-disable-next-line @typescript-eslint/require-await
    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    expect(loadOptions).toHaveBeenCalledTimes(initialCallCount + 1);
    expect(loadOptions).toHaveBeenLastCalledWith("on", expect.any(AbortSignal));
  });
});

// ---------------------------------------------------------------------------
// spec: combobox-async, "The selected option's label is not a search term"
// and "Changes to the search text continue to load options".
// ---------------------------------------------------------------------------

describe("selected label is not a search term", () => {
  const games: Option<number>[] = [
    { value: 1, label: "Fortnite" },
    { value: 2, label: "Fall Guys" },
    { value: 3, label: "Rocket League" },
  ];
  const allLabels = games.map(({ label }) => label);

  // A server-side search: results are narrowed by the search text only.
  const createLoadOptions = () =>
    jest.fn((search: string, _signal: AbortSignal) =>
      Promise.resolve(
        games.filter(({ label }) =>
          label.toLowerCase().includes(search.toLowerCase())
        )
      )
    );

  const searches = (loadOptions: ReturnType<typeof createLoadOptions>) =>
    loadOptions.mock.calls.map(([search]) => search);

  const optionLabels = () =>
    screen.getAllByRole("option").map(option => option.textContent);

  // Lets the 0 ms debounce timer, its promise resolution and follow-up
  // effects settle. Every test in this suite renders with `debounceTime={0}`,
  // so the pending debounce timer is already registered by the time this
  // runs; a same-delay `setTimeout` queued afterwards is guaranteed by Node's
  // timer FIFO ordering to fire after it, however long the event loop takes
  // to get there. That makes this immune to CI-runner load, unlike a fixed
  // wall-clock window (e.g. 50 ms) which can be too short under load.
  const settle = () =>
    act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });

  // Clicking the focused input toggles the menu, so re-open with the keyboard.
  const reopenMenu = async () => {
    await userEvent.keyboard("[ArrowDown]");
    await screen.findByRole("listbox");
  };

  const Controlled = ({
    loadOptions,
    initialValue = null,
    onChange,
    ...props
  }: {
    loadOptions: ReturnType<typeof createLoadOptions>;
    initialValue?: Option<number> | null;
    onChange?: (value: Option<number> | null) => void;
    clearable?: boolean;
  }) => {
    const [value, setValue] = React.useState<Option<number> | null>(
      initialValue
    );
    return (
      <>
        <ComboboxAsync
          label="Game"
          value={value}
          onChange={(v: Option<number> | null) => {
            setValue(v);
            onChange?.(v);
          }}
          loadOptions={loadOptions}
          loadingLabel="loading"
          noOptionsLabel="no results"
          loadErrorLabel="error"
          clearLabel="clear"
          debounceTime={0}
          {...props}
        />
        <button type="button" onClick={() => setValue(games[2])}>
          Pick from outside
        </button>
        <button type="button" onClick={() => setValue(null)}>
          Clear from outside
        </button>
      </>
    );
  };

  it("keeps the full list after a pointer selection and does not search for the label", async () => {
    const loadOptions = createLoadOptions();
    const onChange = jest.fn();
    render(<Controlled loadOptions={loadOptions} onChange={onChange} />);

    await userEvent.click(harness.input);
    await userEvent.click(
      await screen.findByRole("option", { name: "Fortnite" })
    );
    await settle();

    expect(onChange).toHaveBeenLastCalledWith(games[0]);
    expect(harness.input).toHaveValue("Fortnite");
    // Only the mount-time empty search, no request for the selected label.
    expect(searches(loadOptions)).toEqual([""]);

    await reopenMenu();
    expect(optionLabels()).toEqual(allLabels);
  });

  it("lets a different option be picked without clearing first", async () => {
    const loadOptions = createLoadOptions();
    const onChange = jest.fn();
    render(<Controlled loadOptions={loadOptions} onChange={onChange} />);

    await userEvent.click(harness.input);
    await userEvent.click(
      await screen.findByRole("option", { name: "Fortnite" })
    );
    await settle();

    await reopenMenu();
    await userEvent.click(screen.getByRole("option", { name: "Fall Guys" }));
    await settle();

    expect(onChange).toHaveBeenLastCalledWith(games[1]);
    expect(harness.input).toHaveValue("Fall Guys");
    expect(searches(loadOptions)).toEqual([""]);
  });

  it("does not search for the label after a keyboard selection", async () => {
    const loadOptions = createLoadOptions();
    const onChange = jest.fn();
    render(<Controlled loadOptions={loadOptions} onChange={onChange} />);

    await userEvent.tab();
    expect(harness.input).toHaveFocus();
    await reopenMenu();
    await screen.findByRole("option", { name: "Fortnite" });
    await userEvent.keyboard("[ArrowDown][Enter]");
    await settle();

    expect(onChange).toHaveBeenCalledTimes(1);
    const [selected] = onChange.mock.calls[0] as [Option<number>];
    expect(harness.input).toHaveValue(selected.label);
    expect(harness.input).toHaveFocus();
    expect(searches(loadOptions)).toEqual([""]);

    await reopenMenu();
    expect(optionLabels()).toEqual(allLabels);
    expect(
      screen.getByRole("option", { name: selected.label })
    ).toHaveAttribute("aria-selected", "true");
  });

  it("keeps a typed search's results after selecting from them", async () => {
    const loadOptions = createLoadOptions();
    render(<Controlled loadOptions={loadOptions} />);

    await userEvent.click(harness.input);
    await screen.findByRole("option", { name: "Fortnite" });
    await userEvent.keyboard("l");
    await waitFor(() => {
      expect(optionLabels()).toEqual(["Fall Guys", "Rocket League"]);
    });

    await userEvent.click(screen.getByRole("option", { name: "Fall Guys" }));
    await settle();

    expect(harness.input).toHaveValue("Fall Guys");
    expect(searches(loadOptions)).toEqual(["", "l"]);

    await reopenMenu();
    expect(optionLabels()).toEqual(["Fall Guys", "Rocket League"]);
  });

  it("searches with empty text when mounted with a controlled value", async () => {
    const loadOptions = createLoadOptions();
    render(<Controlled loadOptions={loadOptions} initialValue={games[1]} />);

    expect(harness.input).toHaveValue("Fall Guys");
    await settle();
    expect(searches(loadOptions)).toEqual([""]);

    await userEvent.click(harness.input);
    await screen.findByRole("listbox");
    expect(optionLabels()).toEqual(allLabels);
  });

  it("searches with empty text when mounted with a default value", async () => {
    const loadOptions = createLoadOptions();
    render(
      <ComboboxAsync
        label="Game"
        defaultValue={games[1]}
        loadOptions={loadOptions}
        loadingLabel="loading"
        noOptionsLabel="no results"
        loadErrorLabel="error"
        debounceTime={0}
      />
    );

    expect(harness.input).toHaveValue("Fall Guys");
    await settle();
    expect(searches(loadOptions)).toEqual([""]);
  });

  it("searches with empty text when a controlled value is set right after mount", async () => {
    const loadOptions = createLoadOptions();
    // e.g. form state hydrated in an effect, before the initial debounce runs
    const Hydrated = () => {
      const [value, setValue] = React.useState<Option<number> | null>(null);
      React.useEffect(() => {
        setValue(games[1]);
      }, []);
      return (
        <ComboboxAsync
          label="Game"
          value={value}
          onChange={(v: Option<number>) => setValue(v)}
          loadOptions={loadOptions}
          loadingLabel="loading"
          noOptionsLabel="no results"
          loadErrorLabel="error"
          debounceTime={0}
        />
      );
    };
    render(<Hydrated />);

    await waitFor(() => {
      expect(harness.input).toHaveValue("Fall Guys");
    });
    await settle();
    expect(searches(loadOptions)).toEqual([""]);

    await userEvent.click(harness.input);
    await screen.findByRole("listbox");
    expect(optionLabels()).toEqual(allLabels);
  });

  it("does not search when a controlled value is changed from outside", async () => {
    const loadOptions = createLoadOptions();
    render(<Controlled loadOptions={loadOptions} />);
    await settle();

    await userEvent.click(
      screen.getByRole("button", { name: "Pick from outside" })
    );
    await settle();

    expect(harness.input).toHaveValue("Rocket League");
    expect(searches(loadOptions)).toEqual([""]);
  });

  describe("free-solo commit", () => {
    const loadStrings = () =>
      jest.fn((search: string, _signal: AbortSignal) =>
        Promise.resolve(
          [
            { value: "Fortnite", label: "Fortnite" },
            { value: "Fall Guys", label: "Fall Guys" },
          ].filter(({ label }) =>
            label.toLowerCase().includes(search.toLowerCase())
          )
        )
      );

    const renderFreeSolo = (
      loadOptions: ReturnType<typeof loadStrings>,
      onChange: jest.Mock
    ) =>
      render(
        <ComboboxAsync
          label="Game"
          freeSolo
          createOptionLabel="Add"
          onChange={onChange}
          loadOptions={loadOptions}
          loadingLabel="loading"
          noOptionsLabel="no results"
          loadErrorLabel="error"
          debounceTime={0}
        />
      );

    it("does not search for an option added from the menu", async () => {
      const loadOptions = loadStrings();
      const onChange = jest.fn();
      renderFreeSolo(loadOptions, onChange);

      await userEvent.click(harness.input);
      await userEvent.keyboard("Halo");
      const addItem = await screen.findByText('Add "Halo"');
      await settle();
      const callsBeforeCommit = loadOptions.mock.calls.length;

      await userEvent.click(addItem);
      await settle();

      expect(onChange).toHaveBeenLastCalledWith({
        value: "Halo",
        label: "Halo",
      });
      expect(harness.input).toHaveValue("Halo");
      expect(loadOptions).toHaveBeenCalledTimes(callsBeforeCommit);
    });

    it("does not search for an option committed on blur", async () => {
      const loadOptions = loadStrings();
      const onChange = jest.fn();
      renderFreeSolo(loadOptions, onChange);

      await userEvent.click(harness.input);
      await userEvent.keyboard("Halo");
      await screen.findByText('Add "Halo"');
      await settle();
      const callsBeforeCommit = loadOptions.mock.calls.length;

      await userEvent.tab();
      await settle();

      expect(onChange).toHaveBeenLastCalledWith({
        value: "Halo",
        label: "Halo",
      });
      expect(harness.input).toHaveValue("Halo");
      expect(loadOptions).toHaveBeenCalledTimes(callsBeforeCommit);
    });
  });

  describe("with a pending debounced search", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it("still completes the typed search when an option is selected before the debounce elapses", async () => {
      const loadOptions = createLoadOptions();
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(
        <ComboboxAsync
          label="Game"
          loadOptions={loadOptions}
          loadingLabel="loading"
          noOptionsLabel="no results"
          loadErrorLabel="error"
          debounceTime={300}
        />
      );

      await user.click(harness.input);
      // eslint-disable-next-line @typescript-eslint/require-await
      await act(async () => {
        jest.advanceTimersByTime(300);
      });
      await screen.findByRole("option", { name: "Fortnite" });

      // Type, then select from the list already shown before the debounce runs.
      await user.keyboard("l");
      await user.click(screen.getByRole("option", { name: "Fortnite" }));
      expect(harness.input).toHaveValue("Fortnite");

      // eslint-disable-next-line @typescript-eslint/require-await
      await act(async () => {
        jest.advanceTimersByTime(300);
      });
      await act(async () => {
        await Promise.resolve();
      });

      expect(searches(loadOptions)).toEqual(["", "l"]);

      await user.keyboard("[ArrowDown]");
      await screen.findByRole("listbox");
      expect(optionLabels()).toEqual(["Fall Guys", "Rocket League"]);
    });
  });

  it("searches when the input is edited after a selection", async () => {
    const loadOptions = createLoadOptions();
    render(<Controlled loadOptions={loadOptions} />);

    await userEvent.click(harness.input);
    await userEvent.click(
      await screen.findByRole("option", { name: "Fortnite" })
    );
    await settle();

    await userEvent.type(harness.input, "{Backspace>4/}");

    expect(harness.input).toHaveValue("Fort");
    await waitFor(() => {
      expect(loadOptions).toHaveBeenLastCalledWith(
        "Fort",
        expect.any(AbortSignal)
      );
    });
  });

  it("offers the empty-search results after clearing a selection", async () => {
    const loadOptions = createLoadOptions();
    const onChange = jest.fn();
    render(
      <Controlled loadOptions={loadOptions} onChange={onChange} clearable />
    );

    await userEvent.click(harness.input);
    await screen.findByRole("option", { name: "Fortnite" });
    await userEvent.keyboard("l");
    await waitFor(() => {
      expect(optionLabels()).toEqual(["Fall Guys", "Rocket League"]);
    });
    await userEvent.click(screen.getByRole("option", { name: "Fall Guys" }));
    await settle();

    await userEvent.click(screen.getByTestId("combobox-clear"));
    await settle();

    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(harness.input).toHaveValue("");
    expect(searches(loadOptions)).toEqual(["", "l", ""]);

    await reopenMenu();
    expect(optionLabels()).toEqual(allLabels);
  });

  it("offers the empty-search results after the value is cleared from outside", async () => {
    const loadOptions = createLoadOptions();
    render(<Controlled loadOptions={loadOptions} />);

    await userEvent.click(harness.input);
    await screen.findByRole("option", { name: "Fortnite" });
    await userEvent.keyboard("l");
    await waitFor(() => {
      expect(optionLabels()).toEqual(["Fall Guys", "Rocket League"]);
    });
    await userEvent.click(screen.getByRole("option", { name: "Fall Guys" }));
    await settle();

    await userEvent.click(
      screen.getByRole("button", { name: "Clear from outside" })
    );
    await settle();

    expect(harness.input).toHaveValue("");
    expect(searches(loadOptions)).toEqual(["", "l", ""]);

    await userEvent.click(harness.input);
    await screen.findByRole("listbox");
    expect(optionLabels()).toEqual(allLabels);
  });

  it("does not search when an option is selected in multi-select", async () => {
    const loadOptions = createLoadOptions();
    const onChange = jest.fn();
    render(
      <ComboboxAsync
        label="Games"
        multiple
        onChange={onChange}
        loadOptions={loadOptions}
        loadingLabel="loading"
        noOptionsLabel="no results"
        loadErrorLabel="error"
        removeLabel="remove"
        debounceTime={0}
      />
    );

    await userEvent.click(harness.input);
    await userEvent.click(
      await screen.findByRole("option", { name: "Fortnite" })
    );
    await settle();

    expect(onChange).toHaveBeenLastCalledWith([games[0]]);
    expect(harness.input).toHaveValue("");
    expect(searches(loadOptions)).toEqual([""]);
  });
});

describe("Multi-select", () => {
  it("preserves selected options across searches", async () => {
    const allOptions: Option<number>[] = [
      { value: 1, label: "Apple" },
      { value: 2, label: "Banana" },
      { value: 3, label: "Cherry" },
      { value: 4, label: "Avocado" },
    ];

    const loadOptions = jest.fn((search: string) =>
      Promise.resolve(
        allOptions.filter(({ label }) =>
          label.toLowerCase().includes(search.toLowerCase())
        )
      )
    );

    const MultiTemplate = () => {
      const [value, setValue] = React.useState<Option<number>[]>([]);
      return (
        <ComboboxAsync
          label="Fruits"
          multiple
          value={value}
          onChange={(v: Option<number>[]) => setValue(v)}
          loadOptions={loadOptions}
          loadingLabel="loading"
          noOptionsLabel="no results"
          loadErrorLabel="error"
          removeLabel="remove"
          debounceTime={0}
        />
      );
    };

    render(<MultiTemplate />);

    // Open and wait for options to load
    await userEvent.click(harness.input);
    const appleOption = await screen.findByText("Apple");
    await userEvent.click(appleOption);

    // "Apple" should now be a selected chip (may also appear as option in dropdown)
    expect(screen.getAllByText("Apple").length).toBeGreaterThanOrEqual(1);

    // Type to search for something that excludes Apple from results
    await userEvent.keyboard("Cherry");

    // Wait for filtered results, "Cherry" should appear and "Banana" should not

    await waitFor(() => {
      expect(screen.getAllByText("Cherry").length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText("Banana")).not.toBeInTheDocument();
    });

    // "Apple" should still be visible, the chip persists as a selection
    // even though "Cherry" search results don't include Apple.
    // The getSelectedOptions function in ComboboxAsync keeps selected options
    // in the options array so ComboBox doesn't clear them.
    expect(screen.getAllByText("Apple").length).toBeGreaterThanOrEqual(1);
  });
});

describe("Clearable", () => {
  it("shows clear button when clearable and value is selected", async () => {
    const onChange = jest.fn();

    render(
      template({
        clearable: true,
        clearLabel: "Clear selection",
        value: { value: 1, label: "one" },
        onChange,
      })
    );

    const clearButton = screen.getByTestId("combobox-clear");
    expect(clearButton).toBeInTheDocument();

    await userEvent.click(clearButton);

    expect(onChange).toHaveBeenCalledWith(null);
  });
});

describe("Default searchable behavior", () => {
  it("opens menu and loads options on focus", async () => {
    const loadOptions = jest.fn(() =>
      Promise.resolve<Option<number>[]>([
        { value: 1, label: "Alpha" },
        { value: 2, label: "Beta" },
      ])
    );

    render(
      template({
        loadOptions,
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    // Options should load and appear

    await waitFor(() => {
      expect(screen.getByText("Alpha")).toBeInTheDocument();
      expect(screen.getByText("Beta")).toBeInTheDocument();
    });

    // loadOptions should have been called with empty string for initial load
    expect(loadOptions).toHaveBeenCalledWith("", expect.any(AbortSignal));
  });

  it("filters options based on user input via loadOptions", async () => {
    const loadOptions = jest.fn((search: string) =>
      Promise.resolve<Option<number>[]>(
        [
          { value: 1, label: "Alpha" },
          { value: 2, label: "Beta" },
        ].filter(({ label }) =>
          label.toLowerCase().includes(search.toLowerCase())
        )
      )
    );

    render(
      template({
        loadOptions,
        value: null,
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    // Wait for initial load
    await screen.findByText("Alpha");

    // Type to filter
    await userEvent.keyboard("bet");

    // Should show only Beta

    await waitFor(() => {
      expect(screen.getByText("Beta")).toBeInTheDocument();
      expect(screen.queryByText("Alpha")).not.toBeInTheDocument();
    });
  });

  it("shows noOptionsLabel when search returns empty results", async () => {
    const loadOptions = jest.fn(() => Promise.resolve<Option<number>[]>([]));

    render(
      template({
        loadOptions,
        noOptionsLabel: "No matching results",
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    await waitFor(() => {
      expect(screen.getByText("No matching results")).toBeInTheDocument();
    });
  });
});

describe("AbortController", () => {
  it("aborts previous request when new input is typed", async () => {
    const signals: AbortSignal[] = [];
    const loadOptions = jest.fn((_search: string, signal: AbortSignal) => {
      signals.push(signal);
      return new Promise<Option<number>[]>(resolve => {
        // Simulate a slow request
        setTimeout(() => resolve([]), 500);
      });
    });

    render(
      template({
        loadOptions,
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    // Wait for first loadOptions call
    await waitFor(() => {
      expect(loadOptions).toHaveBeenCalledTimes(1);
    });

    // Type to trigger a new search, the effect cleanup aborts the previous controller
    await userEvent.keyboard("a");

    await waitFor(() => {
      expect(loadOptions).toHaveBeenCalledTimes(2);
    });

    // The first signal should have been aborted
    expect(signals[0].aborted).toBe(true);
  });
});

describe("Dividers", () => {
  it("renders a divider returned from loadOptions without a cast", async () => {
    // The array literal mixes Option and ComboBoxDivider entries and is passed
    // to loadOptions with no cast, this only type-checks because the
    // non-virtualized loadOptions return type was widened to
    // (Option<Value> | ComboBoxDivider)[].
    const loadOptions = jest.fn(() =>
      Promise.resolve([
        { value: 1, label: "Alpha" },
        { divider: true },
        { value: 2, label: "Beta" },
      ])
    );

    render(
      template({
        loadOptions,
        value: null,
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    await waitFor(() => {
      expect(screen.getByText("Alpha")).toBeInTheDocument();
      expect(screen.getByText("Beta")).toBeInTheDocument();
    });

    // The divider renders as a separator between the two options.
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });
});

describe("Error prop", () => {
  it("shows the error prop when no loadErrorLabel is active", () => {
    render(
      template({
        error: "Field is required",
        debounceTime: 0,
      })
    );

    expect(screen.getByText("Field is required")).toBeInTheDocument();
  });

  it("loadErrorLabel takes precedence over error prop when load fails", async () => {
    const loadOptions = jest.fn(() =>
      Promise.reject(new Error("Network error"))
    );

    render(
      template({
        loadOptions,
        error: "Field is required",
        loadErrorLabel: "Connection failed",
        debounceTime: 0,
      })
    );

    await userEvent.click(harness.input);

    await waitFor(() => {
      expect(screen.getByText("Connection failed")).toBeInTheDocument();
    });
  });
});

// ---------------------------------------------------------------------------
// Pointer targets that open the menu (spec: combobox-pointer-open-target)
// ---------------------------------------------------------------------------

describe("pointer control tests", () => {
  const fruits: Option<number>[] = [
    { value: 1, label: "Apple" },
    { value: 2, label: "Banana" },
  ];

  const multiTemplate = (
    value: Option<number>[],
    onChange?: (value: Option<number>[]) => void
  ) => (
    <ComboboxAsync
      label="Fruits"
      multiple
      value={value}
      onChange={onChange}
      loadOptions={(search: string) =>
        Promise.resolve(
          fruits.filter(({ label }) =>
            label.toLowerCase().includes(search.toLowerCase())
          )
        )
      }
      loadingLabel="loading"
      noOptionsLabel="no results"
      loadErrorLabel="error"
      removeLabel="remove"
      debounceTime={0}
    />
  );

  it("opens the list and loads options when a selection chip is clicked", async () => {
    const onChange = jest.fn();
    render(multiTemplate([fruits[0]], onChange));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    await userEvent.click(chipBody("Apple"));

    expect(await screen.findByRole("listbox")).toBeInTheDocument();
    // Options load exactly as they do when the menu is opened any other way.
    expect(
      await screen.findByRole("option", { name: "Banana" })
    ).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("removes a chip without opening the list when its remove control is clicked", async () => {
    const onChange = jest.fn();
    render(multiTemplate([fruits[0], fruits[1]], onChange));

    await userEvent.click(chipRemoveControl("Apple"));

    expect(onChange).toHaveBeenCalledWith([fruits[1]]);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  // spec: combobox-selection-removal-focus. Uncontrolled, so the removal
  // really empties the field and unmounts the group focus was sitting on.
  it("returns focus to the search input when the last chip is removed", async () => {
    render(
      <ComboboxAsync
        label="Fruits"
        multiple
        defaultValue={[fruits[0]]}
        loadOptions={() => Promise.resolve(fruits)}
        loadingLabel="loading"
        noOptionsLabel="no results"
        loadErrorLabel="error"
        removeLabel="remove"
        debounceTime={0}
      />
    );

    await userEvent.click(chipRemoveControl("Apple"));

    expect(harness.input).toHaveFocus();
    expect(document.body).not.toHaveFocus();

    // Opening from the returned focus loads options as it does any other way.
    await userEvent.keyboard("[ArrowDown]");
    expect(
      await screen.findByRole("option", { name: "Banana" })
    ).toBeInTheDocument();
  });
});
