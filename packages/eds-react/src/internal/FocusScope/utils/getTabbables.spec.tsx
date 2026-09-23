import React from "react";
import { render, screen } from "@testing-library/react";
import {
  FOCUS_SCOPE_ATTRIBUTE,
  FOCUS_SCOPE_IGNORE_ATTRIBUTE,
  FOCUS_SCOPE_TABBABLE_ATTRIBUTE,
} from "../consts";
import { getTabbables } from "./getTabbables";

const harness = {
  get scope() {
    return screen.getByTestId("scope");
  },
  get tabbables() {
    return screen.getAllByTestId("tabbable");
  },
};

describe("<FocusScope />: getTabbables", () => {
  it("gets tabbable elements", () => {
    render(
      <form {...{ [FOCUS_SCOPE_ATTRIBUTE]: "" }} data-testid="scope">
        <button type="button" data-testid="tabbable">
          I am a button!
        </button>
        <button type="button" disabled>
          I am a disabled button!
        </button>

        <select data-testid="tabbable">
          <option>I am a select option!</option>
        </select>
        <select disabled>
          <option>I am a disabled select option!</option>
        </select>

        <textarea data-testid="tabbable" defaultValue="I am a text area!" />
        <textarea disabled defaultValue="I am a disabled text area!" />

        <input
          type="text"
          data-testid="tabbable"
          defaultValue="I am a input!"
        />
        <input type="text" disabled defaultValue="I am a disabled input!" />

        <a href="/" data-testid="tabbable">
          I am a link!
        </a>
        {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
        <a>I am a disabled link!</a>

        {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
        <p tabIndex={0} data-testid="tabbable">
          I am a paragraph with a tab index!
        </p>
        <p tabIndex={-1}>I am a paragraph with a negative tab index!</p>

        {/* TODO: Jest does not support `checkVisibility`. Add support for when the library will support this. */}
        {/* <textarea hidden defaultValue="I am not a visible text area!" />
        <textarea
          style={{ display: "none" }}
          defaultValue="I am not a visible text area!"
        />
        <textarea
          style={{ visibility: "hidden" }}
          defaultValue="I am not a visible text area!"
        /> */}

        <input
          type="text"
          tabIndex={-1}
          defaultValue="I am not a tabbable input!"
        />

        <input
          type="text"
          tabIndex={-1}
          data-testid="tabbable"
          {...{ [FOCUS_SCOPE_TABBABLE_ATTRIBUTE]: "" }}
          defaultValue="I am a tabbable input because I was previously marked as tabbable; nevertheless, it has a negative tab index!"
        />

        <input
          type="text"
          {...{ [FOCUS_SCOPE_IGNORE_ATTRIBUTE]: "" }}
          defaultValue="I am an ignored input!"
        />

        <div {...{ [FOCUS_SCOPE_ATTRIBUTE]: "" }}>
          <button type="button">I am a button in another scope!</button>
        </div>
      </form>
    );

    const tabbables = getTabbables(harness.scope, harness.scope);

    expect(tabbables).toEqual(harness.tabbables);
    expect(
      tabbables.every(node => node.hasAttribute(FOCUS_SCOPE_TABBABLE_ATTRIBUTE))
    ).toBe(true);
  });
});
