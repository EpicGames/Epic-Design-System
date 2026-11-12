import { render, screen } from "@testing-library/react";
import React from "react";
import Text from "@epicgames/eds-react/Text";
import { text } from "../internal/testData";
import { lastFontWeightRule } from "../internal/lastFontWeightRule";
import { commonTests } from "../../../../tests/common-test-utils";
import { textConstruction } from "./textConstruction";
import { textClasses } from "./textClasses.css";

commonTests(<Text variant="uiMD">{text}</Text>);

it("can be overridden", () => {
  render(
    <Text as="h1" variant="headingXL">
      {text}
    </Text>
  );
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H1");
});

it("heading4XL", () => {
  render(<Text variant="heading4XL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H1");
});
it("heading3XL", () => {
  render(<Text variant="heading3XL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H1");
});
it("heading2XL", () => {
  render(<Text variant="heading2XL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H2");
});
it("headingXL", () => {
  render(<Text variant="headingXL">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H3");
});
it("headingLG", () => {
  render(<Text variant="headingLG">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H4");
});
it("headingMD", () => {
  render(<Text variant="headingMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H5");
});
it("headingSM", () => {
  render(<Text variant="headingSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("H6");
});
it("paragraphLG", () => {
  render(<Text variant="paragraphLG">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("P");
});
it("paragraphMD", () => {
  render(<Text variant="paragraphMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("P");
});
it("paragraphSM", () => {
  render(<Text variant="paragraphSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("P");
});
it("uiLG", () => {
  render(<Text variant="uiLG">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("uiMD", () => {
  render(<Text variant="uiMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("uiSM", () => {
  render(<Text variant="uiSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("eyebrowMD", () => {
  render(<Text variant="eyebrowMD">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});
it("eyebrowSM", () => {
  render(<Text variant="eyebrowSM">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("SPAN");
});

it("code-block wraps children in code element", () => {
  render(<Text variant="code-block">{text}</Text>);
  // eslint-disable-next-line testing-library/no-node-access
  const preEl = screen.getByText(text).closest("pre");
  expect(preEl).toBeInTheDocument();
  // eslint-disable-next-line testing-library/no-node-access
  expect(preEl?.querySelector("code")).toBeInTheDocument();
});

it("code-inline renders as code element", () => {
  render(<Text variant="code-inline">{text}</Text>);
  const textEl = screen.getByText(text);
  expect(textEl.nodeName).toBe("CODE");
});

it("logs error when marginBlockEnd used with non-paragraph variant", () => {
  const consoleSpy = jest.spyOn(console, "error").mockImplementation();
  render(
    <Text variant="uiMD" marginBlockEnd>
      {text}
    </Text>
  );
  expect(consoleSpy).toHaveBeenCalledWith(
    "Text:",
    expect.arrayContaining([
      expect.stringContaining(
        "`marginBlockEnd` is supported only in paragraphs"
      ),
    ])
  );
  consoleSpy.mockRestore();
});

it("allows marginBlockEnd with paragraph variants", () => {
  render(
    <Text variant="paragraphMD" marginBlockEnd>
      {text}
    </Text>
  );
  expect(screen.getByText(text)).toBeInTheDocument();
});

// The inline-link selector in `Link/Link.css.ts` lists the `Text` recipe base
// class as a prose context, which is what keeps a `Link` inline inside a `Text`
// whose rendered element is not itself in the prose element list. These are the
// cases that entry protects, so they must keep the recipe base class and must
// not render a `table` element (the selector's `:not(table)` guard, which
// excludes EDS `Table` roots).
describe("inline-link prose context", () => {
  it.each([
    [
      "div",
      <Text as="div" variant="uiMD" key="div">
        {text}
      </Text>,
      "DIV",
    ],
    [
      "summary",
      <Text as="summary" variant="uiMD" key="summary">
        {text}
      </Text>,
      "SUMMARY",
    ],
  ])("Text as=%s carries the Text recipe base class", (_name, element, tag) => {
    render(element);
    const textEl = screen.getByText(text);
    expect(textEl.nodeName).toBe(tag);
    expect(textEl).toHaveClass(textClasses.root);
  });

  it("code-block carries the Text recipe base class on its pre", () => {
    render(<Text variant="code-block">{text}</Text>);
    // eslint-disable-next-line testing-library/no-node-access
    const preEl = screen.getByText(text).closest("pre");
    expect(preEl).toBeInTheDocument();
    expect(preEl).toHaveClass(textClasses.root);
  });
});

describe("textConstruction conformance", () => {
  /* eslint-disable testing-library/no-node-access */
  it.each(textConstruction.variantKeys)(
    "matches the rendered root for variant=%s",
    variant => {
      const { container } = render(<Text variant={variant}>{text}</Text>);
      expect(container.firstElementChild).toHaveAttribute(
        "class",
        textConstruction.root({ variant })
      );
    }
  );

  it.each(textConstruction.colorKeys)(
    "matches the rendered root for color=%s",
    color => {
      const { container } = render(
        <Text variant="uiMD" color={color}>
          {text}
        </Text>
      );
      expect(container.firstElementChild).toHaveAttribute(
        "class",
        textConstruction.root({ variant: "uiMD", color })
      );
    }
  );

  it("matches the rendered root with noWrap", () => {
    const { container } = render(
      <Text variant="uiMD" noWrap>
        {text}
      </Text>
    );
    expect(container.firstElementChild).toHaveAttribute(
      "class",
      textConstruction.root({ variant: "uiMD", noWrap: true })
    );
  });

  it.each(["hidden", "ellipsis"] as const)(
    "matches the rendered root for overflow=%s",
    overflow => {
      const { container } = render(
        <Text variant="uiMD" overflow={overflow}>
          {text}
        </Text>
      );
      expect(container.firstElementChild).toHaveAttribute(
        "class",
        textConstruction.root({ variant: "uiMD", overflow })
      );
    }
  );

  it.each(
    textConstruction.variantKeys.filter(variant =>
      variant.startsWith("paragraph")
    )
  )(
    "matches the compound-variant class for marginBlockEnd on variant=%s",
    variant => {
      const { container } = render(
        <Text variant={variant} marginBlockEnd>
          {text}
        </Text>
      );
      expect(container.firstElementChild).toHaveAttribute(
        "class",
        textConstruction.root({ variant, marginBlockEnd: true })
      );
    }
  );
  /* eslint-enable testing-library/no-node-access */
});

describe("textClasses contract", () => {
  // jest-transform skips the build-time serializer, so a published class the
  // build never renders still passes here; `verify-class-contracts.mjs` covers
  // that against `dist`.
  it.each([
    "headingXL",
    "paragraphMD",
    "uiLG",
    "eyebrowMD",
    "listMD",
    "code-inline",
  ] as const)(
    "%s is a single, selector-safe name present on the element",
    variant => {
      render(<Text variant={variant}>flat</Text>);
      const el = screen.getByText("flat");
      expect(textClasses.variant[variant]).not.toContain(" ");
      expect(el).toHaveClass(textClasses.variant[variant]);
    }
  );

  it("root is a single, selector-safe name present on the element", () => {
    render(<Text variant="uiMD">flat</Text>);
    expect(textClasses.root).not.toContain(" ");
    expect(screen.getByText("flat")).toHaveClass(textClasses.root);
  });

  it("the construction carries the composed base the flat class cannot", () => {
    // family/weight/antialiasing live in classes composed into each ramp; the
    // complete applied value must therefore be more than the flat single name.
    const applied = textConstruction.root({ variant: "uiSM" });
    expect(applied.split(" ")).toContain(textClasses.variant.uiSM);
    expect(applied.split(" ").length).toBeGreaterThan(2);
  });

  // Weight resolves by value, not ramp size. Both directions, since a
  // size-based rule can fix one while breaking the other.
  it.each([
    ["uiLGBold", "uiSMMedium"],
    ["uiSMBold", "uiLGMedium"],
  ] as const)(
    "%s composed with %s resolves to the Bold weight",
    (boldVariant, mediumVariant) => {
      const mediumClass = textConstruction.root({ variant: mediumVariant });
      render(
        <Text variant={boldVariant} className={mediumClass}>
          {text}
        </Text>
      );
      const winner = lastFontWeightRule(
        screen.getByText(text).className.split(" ")
      );
      expect(winner?.value).toContain("--font-weight-bold");
    }
  );
});
