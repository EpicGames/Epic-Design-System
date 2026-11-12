import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import CodeSnippet from "@epicgames/eds-react/CodeSnippet";
import { commonTests } from "../../../../tests/common-test-utils";
import javascript from "./languages/javascript";

jest.mock("./languages/javascript");

const originalClipboard = Object.getOwnPropertyDescriptor(
  navigator,
  "clipboard"
);

afterEach(() => {
  if (originalClipboard) {
    Object.defineProperty(navigator, "clipboard", originalClipboard);
  }
});

const sampleCode = `function hello() {
  console.log("Hello, world!");
}`;

commonTests(
  <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
    {sampleCode}
  </CodeSnippet>,
  {
    axe: {
      rules: {
        "button-name": { enabled: false }, // False positive with tooltip button
      },
    },
  }
);

it("renders code content", () => {
  const { container } = render(
    <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
      {sampleCode}
    </CodeSnippet>
  );

  expect(container).toHaveTextContent("function hello");
  expect(container).toHaveTextContent("console.log");
});

it("applies correct language attribute", () => {
  // The top-level jest.mock() auto-mocks the language pack with no
  // displayName, so supply one inline. react-syntax-highlighter renders
  // `language-<displayName>` on the root element once `setLanguageName`
  // commits, which lets us assert the prop actually drove the DOM.
  const fakeLang = {
    displayName: "fakelang",
  } as unknown as typeof javascript;

  render(
    <CodeSnippet
      language={fakeLang}
      copyLabel="Copy"
      copiedLabel="Copied"
      syntaxHighlighterProps={{
        "data-testid": "code-block",
      }}
    >
      {sampleCode}
    </CodeSnippet>
  );

  // react-syntax-highlighter renders the <pre data-testid="code-block">
  // wrapping a <code class="language-<displayName>"> element — the
  // displayName is what propagates to the DOM as the language attribute.
  // eslint-disable-next-line testing-library/no-node-access
  const codeEl = screen.getByTestId("code-block").querySelector("code");
  expect(codeEl).toHaveClass("language-fakelang");
});

it("renders with different languages", () => {
  const bashCode = "npm install";
  render(
    <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
      {bashCode}
    </CodeSnippet>
  );

  expect(screen.getByText("npm install")).toBeInTheDocument();
});

it("renders with plaintext", () => {
  const plainText = "This is plain text";
  const { container } = render(
    <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
      {plainText}
    </CodeSnippet>
  );

  expect(container).toHaveTextContent("This is plain text");
});

it("can pass custom syntaxHighlighterProps", () => {
  const { container } = render(
    <CodeSnippet
      language={javascript}
      copyLabel="Copy"
      copiedLabel="Copied"
      syntaxHighlighterProps={{
        showLineNumbers: true,
        "data-testid": "syntax-highlighter",
      }}
    >
      {sampleCode}
    </CodeSnippet>
  );

  // The showLineNumbers prop should be passed through
  expect(container).toHaveTextContent("function hello");
  expect(screen.getByTestId("syntax-highlighter")).toBeInTheDocument();
});

it("shows copy button by default", () => {
  render(
    <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
      {sampleCode}
    </CodeSnippet>
  );

  expect(screen.getByRole("button")).toBeInTheDocument();
});

it("copies code to clipboard when copy button is clicked", async () => {
  const user = userEvent.setup();

  // Mock the clipboard API. Save the original descriptor and mark the
  // override configurable so it can be reliably restored after the test.
  const writeTextMock = jest.fn().mockResolvedValue(undefined);
  const originalClipboard = Object.getOwnPropertyDescriptor(
    navigator,
    "clipboard"
  );
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    writable: true,
    value: {
      writeText: writeTextMock,
    },
  });

  try {
    render(
      <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
        {sampleCode}
      </CodeSnippet>
    );

    const copyButton = screen.getByRole("button");
    await user.click(copyButton);

    expect(writeTextMock).toHaveBeenCalledWith(sampleCode.trim());
  } finally {
    if (originalClipboard) {
      Object.defineProperty(navigator, "clipboard", originalClipboard);
    } else {
      delete (navigator as { clipboard?: Clipboard }).clipboard;
    }
  }
});

it("swaps the icon when the copy button is clicked", async () => {
  const user = userEvent.setup();

  // Mock the clipboard API. Mark override configurable so cleanup can
  // restore the original descriptor even when none existed.
  const writeTextMock = jest.fn().mockResolvedValue(undefined);
  const originalClipboard = Object.getOwnPropertyDescriptor(
    navigator,
    "clipboard"
  );
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    writable: true,
    value: { writeText: writeTextMock },
  });

  try {
    render(
      <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
        {sampleCode}
      </CodeSnippet>
    );

    const copyButton = screen.getByRole("button");
    // eslint-disable-next-line testing-library/no-node-access
    const beforeIconHtml = copyButton.querySelector("svg")?.outerHTML;
    expect(beforeIconHtml).toBeDefined();

    await user.click(copyButton);

    // After the click, the icon SVG inside the button must change from
    // the copy-state icon to the copied-state icon.
    await waitFor(() => {
      // eslint-disable-next-line testing-library/no-node-access
      const afterIconHtml = copyButton.querySelector("svg")?.outerHTML;
      expect(afterIconHtml).not.toBe(beforeIconHtml);
    });
    // eslint-disable-next-line testing-library/no-node-access
    expect(copyButton.querySelector("svg")?.outerHTML).toBeDefined();
  } finally {
    if (originalClipboard) {
      Object.defineProperty(navigator, "clipboard", originalClipboard);
    } else {
      delete (navigator as { clipboard?: Clipboard }).clipboard;
    }
  }
});

it("handles clipboard API not being available", async () => {
  const user = userEvent.setup();
  const consoleSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

  // Mock navigator without clipboard
  Object.defineProperty(navigator, "clipboard", {
    value: undefined,
    writable: true,
  });

  render(
    <CodeSnippet language={javascript} copyLabel="Copy" copiedLabel="Copied">
      {sampleCode}
    </CodeSnippet>
  );

  const copyButton = screen.getByRole("button");
  await user.click(copyButton);

  expect(consoleSpy).toHaveBeenCalledWith("Clipboard not supported");

  consoleSpy.mockRestore();
});

it("renders without copy button when copyLabel is empty", () => {
  render(<CodeSnippet language={javascript}>{sampleCode}</CodeSnippet>);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

it("renders without copy button when copiedLabel is empty", () => {
  render(
    <CodeSnippet language={javascript} copyLabel="Copy">
      {sampleCode}
    </CodeSnippet>
  );
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

it("renders without language (plain text)", () => {
  const { container } = render(
    <CodeSnippet copyLabel="Copy" copiedLabel="Copied">
      {sampleCode}
    </CodeSnippet>
  );
  expect(container).toHaveTextContent("function hello");
});

it("uses custom copy labels on the tooltip before and after clicking", async () => {
  const user = userEvent.setup();

  // Mock the clipboard API. Save and mark configurable so the override
  // restores cleanly after the test.
  const writeTextMock = jest.fn().mockResolvedValue(undefined);
  const originalClipboard = Object.getOwnPropertyDescriptor(
    navigator,
    "clipboard"
  );
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    writable: true,
    value: { writeText: writeTextMock },
  });

  try {
    render(
      <CodeSnippet
        language={javascript}
        copyLabel="Copy this code"
        copiedLabel="Code copied successfully!"
      >
        {sampleCode}
      </CodeSnippet>
    );

    const copyButton = screen.getByRole("button");

    // Hover surfaces the idle copyLabel in the tooltip.
    await user.hover(copyButton);
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Copy this code"
    );

    // After clicking, the label swaps to the copiedLabel.
    await user.click(copyButton);
    expect(writeTextMock).toHaveBeenCalledWith(sampleCode.trim());
    await waitFor(() => {
      expect(screen.getByRole("tooltip")).toHaveTextContent(
        "Code copied successfully!"
      );
    });
  } finally {
    if (originalClipboard) {
      Object.defineProperty(navigator, "clipboard", originalClipboard);
    } else {
      delete (navigator as { clipboard?: Clipboard }).clipboard;
    }
  }
});
