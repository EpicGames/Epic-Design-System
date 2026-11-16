import { focusClosestEnabledControl } from "./focusClosestEnabledControl";

/** A chip stand-in: a non-focusable root wrapping its remove control. */
const appendChip = (
  container: HTMLElement,
  label: string,
  { disabled = false, withButton = true } = {}
) => {
  const chip = document.createElement("div");
  if (withButton) {
    const button = document.createElement("button");
    button.setAttribute("aria-label", label);
    button.disabled = disabled;
    chip.appendChild(button);
  }
  container.appendChild(chip);
  return chip;
};

const buildGroup = (
  chips: { label: string; disabled?: boolean; withButton?: boolean }[]
) => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  chips.forEach(({ label, ...options }) =>
    appendChip(container, label, options)
  );
  return { container, ref: { current: container } };
};

const focusedLabel = () =>
  document.activeElement?.getAttribute("aria-label") ?? null;

describe("focusClosestEnabledControl", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("focuses the control of the chip that took the removed chip's place", () => {
    const { ref } = buildGroup([
      { label: "A" },
      { label: "B" },
      { label: "C" },
    ]);

    focusClosestEnabledControl(ref, 1);

    expect(focusedLabel()).toBe("C");
  });

  it("clamps back to the new last chip when the removed chip was last", () => {
    const { ref } = buildGroup([
      { label: "A" },
      { label: "B" },
      { label: "C" },
    ]);

    focusClosestEnabledControl(ref, 2);

    expect(focusedLabel()).toBe("B");
  });

  it("skips a disabled successor and falls back to the enabled predecessor", () => {
    const { ref } = buildGroup([
      { label: "A" },
      { label: "B" },
      { label: "C", disabled: true },
    ]);

    focusClosestEnabledControl(ref, 1);

    expect(focusedLabel()).toBe("A");
    expect(document.body).not.toHaveFocus();
  });

  it("scans past several disabled chips to the next enabled one", () => {
    const { ref } = buildGroup([
      { label: "A" },
      { label: "B", disabled: true },
      { label: "C", disabled: true },
      { label: "D" },
    ]);

    focusClosestEnabledControl(ref, 0);

    expect(focusedLabel()).toBe("D");
  });

  it("focuses the container when every remaining chip is disabled", () => {
    const { container, ref } = buildGroup([
      { label: "A" },
      { label: "B", disabled: true },
    ]);

    focusClosestEnabledControl(ref, 0);

    expect(container).toHaveFocus();
    expect(document.body).not.toHaveFocus();
  });

  it("focuses the container when no chip survives the removal", () => {
    const { container, ref } = buildGroup([{ label: "A" }]);

    focusClosestEnabledControl(ref, 0);

    expect(container).toHaveFocus();
  });

  it("drops the borrowed tabindex once the container is blurred", () => {
    const { container, ref } = buildGroup([{ label: "A" }]);

    focusClosestEnabledControl(ref, 0);
    expect(container).toHaveAttribute("tabindex", "-1");

    container.blur();

    expect(container).not.toHaveAttribute("tabindex");
  });

  it("leaves a container that was already focusable as it found it", () => {
    const { container, ref } = buildGroup([{ label: "A" }]);
    container.setAttribute("tabindex", "0");

    focusClosestEnabledControl(ref, 0);
    container.blur();

    expect(container).toHaveAttribute("tabindex", "0");
  });

  it("does nothing when the ref is empty", () => {
    expect(() =>
      focusClosestEnabledControl({ current: null }, 0)
    ).not.toThrow();
  });

  it("does not throw for an empty container", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);

    expect(() =>
      focusClosestEnabledControl({ current: container }, 0)
    ).not.toThrow();
  });

  it("does not throw when a surviving chip renders no control", () => {
    const { container, ref } = buildGroup([
      { label: "A" },
      { label: "B", withButton: false },
    ]);

    expect(() => focusClosestEnabledControl(ref, 0)).not.toThrow();
    expect(container).toHaveFocus();
  });

  it("ignores text nodes between the chips", () => {
    const { container, ref } = buildGroup([{ label: "A" }, { label: "B" }]);
    container.appendChild(document.createTextNode(" "));

    // Survivors are [chip A, text node]; the text node is visited first and
    // must be stepped over rather than ending the scan.
    expect(() => focusClosestEnabledControl(ref, 1)).not.toThrow();
    expect(focusedLabel()).toBe("A");
  });

  it("does not throw when the container is already detached", () => {
    const { container, ref } = buildGroup([{ label: "A" }]);
    container.remove();

    expect(() => focusClosestEnabledControl(ref, 0)).not.toThrow();
    expect(container).not.toHaveAttribute("tabindex");
  });
});
