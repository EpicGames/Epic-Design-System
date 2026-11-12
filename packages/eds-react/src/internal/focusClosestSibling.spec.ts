import { focusClosestSibling } from "./focusClosestSibling";

describe("focusClosestSibling", () => {
  it("does nothing when containerRef is null", () => {
    const ref = { current: null };
    expect(() => focusClosestSibling(ref, 0)).not.toThrow();
  });

  it("does nothing when container has no children left after removal", () => {
    const container = document.createElement("div");
    const child = document.createElement("button");
    container.appendChild(child);
    const ref = { current: container };
    // Removing index 0 from a 1-child container leaves 0 elements
    expect(() => focusClosestSibling(ref, 0)).not.toThrow();
  });

  it("focuses the last sibling when removed index is beyond remaining length", () => {
    const container = document.createElement("div");
    const child1 = document.createElement("button");
    const child2 = document.createElement("button");
    const child3 = document.createElement("button");
    child1.focus = jest.fn();
    child2.focus = jest.fn();
    child3.focus = jest.fn();
    container.appendChild(child1);
    container.appendChild(child2);
    container.appendChild(child3);
    const ref = { current: container };

    // Remove index 2 (last item). Remaining: [child1, child2]. Length-1 = 1 < 2
    focusClosestSibling(ref, 2);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(child2.focus).toHaveBeenCalled();
  });

  it("does not focus when removed index is within remaining range", () => {
    const container = document.createElement("div");
    const child1 = document.createElement("button");
    const child2 = document.createElement("button");
    const child3 = document.createElement("button");
    child1.focus = jest.fn();
    child2.focus = jest.fn();
    child3.focus = jest.fn();
    container.appendChild(child1);
    container.appendChild(child2);
    container.appendChild(child3);
    const ref = { current: container };

    // Remove index 0. Remaining: [child2, child3]. Length-1 = 1, not < 0
    focusClosestSibling(ref, 0);
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(child1.focus).not.toHaveBeenCalled();
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(child2.focus).not.toHaveBeenCalled();
    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(child3.focus).not.toHaveBeenCalled();
  });
});
