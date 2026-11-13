import { composeEventHandlers } from "./composeEventHandlers";

describe("composeEventHandlers", () => {
  it("runs the own handler before the internal one", () => {
    const calls: string[] = [];
    const handler = composeEventHandlers(
      () => calls.push("own"),
      () => calls.push("internal")
    );
    handler({ defaultPrevented: false });
    expect(calls).toEqual(["own", "internal"]);
  });

  it("skips the internal handler when the event was prevented", () => {
    const internal = jest.fn();
    const handler = composeEventHandlers(
      (event: { defaultPrevented: boolean }) => {
        event.defaultPrevented = true;
      },
      internal
    );
    handler({ defaultPrevented: false });
    expect(internal).not.toHaveBeenCalled();
  });

  it("runs the internal handler alone when there is no own handler", () => {
    const internal = jest.fn();
    composeEventHandlers(undefined, internal)({ defaultPrevented: false });
    expect(internal).toHaveBeenCalledTimes(1);
  });
});
