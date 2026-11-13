/* eslint-disable jest/no-export,testing-library/no-node-access */
import path from "path";
import fs from "fs";
import { render } from "@testing-library/react";
import { axe } from "jest-axe";
import React from "react";
import { lowDensityThemeClass } from "@epicgames/eds-react/theme";
import { EDSProvider } from "../packages/eds-react/src/EDSProvider";
import { SnackbarProvider } from "../packages/eds-react/src/Snackbar";

// Radio and Tab can only be used as part of RadioGroup and Tabs respectively, so they're tested as part of those components instead.
const exclude = ["Radio", "Tab", "EDSProvider", "SnackbarProvider"];

const Wrapper: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <EDSProvider themeClass={lowDensityThemeClass}>
    <SnackbarProvider>{children}</SnackbarProvider>
  </EDSProvider>
);

/** Common tests for all components */
export function commonTests(
  element: JSX.Element,
  options?: {
    /** Interactions to execute after rendering, similar to Storybook play function. */
    play?: () => Promise<void>;
    /** Customize aXe options */
    axe?: Parameters<typeof axe>[1];
    /** Skip root ref test. */
    noRootRefTest?: boolean;
    /** Skip all ref tests. */
    noRefTests?: boolean;
    useProviders?: boolean;
    /** Custom wrapper component for rendering */
    wrapper?: React.ComponentType<{ children: React.ReactNode }>;
  }
) {
  const setup = async (element: React.ReactElement) => {
    const wrapper = options?.wrapper
      ? options.wrapper
      : options?.useProviders
        ? Wrapper
        : undefined;
    const view = render(element, { wrapper });
    await options?.play?.();
    return view;
  };

  // TODO(tests): Test each `render` call in the tests for a11y violations, not just the default component configuration.
  test("has no a11y violations", async () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const { baseElement } = await setup(element);
    const axeOptions = {
      ...options?.axe,
      rules: {
        region: { enabled: false }, // disable landmark rules when testing using baseElement
        ...options?.axe?.rules,
      },
    };
    expect(await axe(baseElement, axeOptions)).toHaveNoViolations();
  });

  test("className prop works", async () => {
    const { baseElement } = await setup(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      React.cloneElement(element, { className: "TEST_CLASS" })
    );
    expect(baseElement.getElementsByClassName("TEST_CLASS")).toHaveLength(1);
  });

  if (!options?.noRefTests) {
    test("ref prop works", async () => {
      const ref = React.createRef();
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      await setup(React.cloneElement(element, { ref }));
      expect(ref.current).not.toBeFalsy();
    });

    if (!options?.noRootRefTest) {
      test("ref prop is at root", async () => {
        const ref = React.createRef();
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        const { container } = await setup(React.cloneElement(element, { ref }));
        // Check all root-level children in case there's multiple elements. This is because some components (like Table) render a fragment of elements.
        expect(container.children).toContain(ref.current);
      });
    }
  }

  test("style prop works", async () => {
    const { baseElement } = await setup(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      React.cloneElement(element, { style: { background: "peachpuff" } })
    );
    expect(
      baseElement.querySelectorAll(`[style*="background: peachpuff"]`)
    ).toHaveLength(1);
  });

  test("id prop works", async () => {
    const { baseElement } = await setup(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      React.cloneElement(element, { id: "TEST_ID" })
    );
    expect(baseElement.querySelectorAll("#TEST_ID")).toHaveLength(1);
  });

  // TODO(tests): add tests for ref forwarding
  // TODO(tests): add tests to ensure all of className/style/id/ref are passed to the same element (usually the root element)
}

export function setupTestLinter(
  lib: string,
  options?: {
    /** Component directories that are not checked. @default the `@epicgames/eds-react` exclude list */
    exclude?: string[];
    /** Spec file to check for a directory, when it is not `<Directory>.spec.tsx`. */
    specFiles?: Record<string, string>;
  }
) {
  const excluded = options?.exclude ?? exclude;
  const dirName = lib.replace("@", "").replace("/", "-");
  const dirPath = path.join(__dirname, `../packages/${dirName}/src`);
  const componentsToTest = fs
    .readdirSync(dirPath)
    .filter(
      filename => filename.match(/^[A-Z]\w+$/) && !excluded.includes(filename)
    )
    .map(filename => ({
      componentName: filename,
      componentDir: path.join(dirPath, filename),
    }));

  describe("All components have tests", () => {
    describe.each(componentsToTest)(
      "$componentName has tests",
      ({ componentName, componentDir }) => {
        const specFile = path.join(
          componentDir,
          options?.specFiles?.[componentName] ?? `${componentName}.spec.tsx`
        );
        test("spec file exists", () => {
          expect(fs.existsSync(specFile)).toBe(true);
        });
        test("has commonTests", () => {
          expect(fs.readFileSync(specFile, "utf8")).toMatch(/\scommonTests\(/);
        });
      }
    );
  });
}

/**
 * Wraps Testing Library's `render` to allow testing controlled components.
 *
 * The `value` prop of `element` is used as the initial value.
 */
export function renderControlled<T>(
  element: React.ReactElement<
    ({ value: T } | { checked: T }) & { onChange?: (newValue: T) => void }
  >
): ReturnType<typeof render> & {
  onChange: (newValue: T) => void;
} {
  let onChange: (newValue: T) => void;

  function Wrapper() {
    const [value, setValue] = React.useState(
      "checked" in element.props ? element.props.checked : element.props.value
    );
    if (!onChange) onChange = jest.fn(setValue);
    return React.cloneElement(element, {
      ["checked" in element.props ? "checked" : "value"]: value,
      onChange,
    });
  }

  return {
    ...render(<Wrapper />),
    onChange: onChange!,
  };
}
